import { Inject, Injectable } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";

export type TokenPayload = { sub: string; email: string };

@Injectable()
export class TokenService {
  constructor(@Inject(JwtService) private readonly jwt: JwtService) {}

  sign(payload: TokenPayload): string {
    return this.jwt.sign(payload);
  }

  verify(token: string): TokenPayload | null {
    try {
      return this.jwt.verify<TokenPayload>(token);
    } catch {
      return null;
    }
  }
}
