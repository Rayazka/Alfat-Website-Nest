import {
  Inject,
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { Request } from "express";
import { TokenPayload } from "../../auth/token.service.js";

type RequestWithUser = Request & { user?: TokenPayload };

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(@Inject(JwtService) private readonly jwt: JwtService) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<RequestWithUser>();
    const header = request.headers.authorization;

    if (!header || !header.startsWith("Bearer ")) {
      throw new UnauthorizedException("Token tidak tersedia");
    }

    const token = header.slice(7).trim();
    if (!token) {
      throw new UnauthorizedException("Token tidak tersedia");
    }

    try {
      const payload = this.jwt.verify<TokenPayload>(token);
      request.user = { sub: payload.sub, email: payload.email };
      return true;
    } catch {
      throw new UnauthorizedException("Token tidak valid");
    }
  }
}
