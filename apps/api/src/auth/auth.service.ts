import {
  Inject,
  ConflictException,
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { User } from "../database/entities/user.entity.js";
import { PasswordService } from "./password.service.js";
import { TokenService } from "./token.service.js";

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly users: Repository<User>,
    @Inject(PasswordService) private readonly passwords: PasswordService,
    @Inject(TokenService) private readonly tokens: TokenService,
  ) {}

  async register(email: string, password: string, name?: string) {
    const existing = await this.users.findOne({ where: { email } });
    if (existing) {
      throw new ConflictException("Email sudah terdaftar");
    }

    const passwordHash = await this.passwords.hashPassword(password);
    const user = this.users.create({
      email,
      passwordHash,
      name: name ?? null,
    });
    const saved = await this.users.save(user);
    return { id: saved.id, email: saved.email };
  }

  async login(email: string, password: string) {
    const user = await this.users.findOne({ where: { email } });
    if (!user) {
      throw new UnauthorizedException("Kredensial tidak valid");
    }

    const valid = await this.passwords.verifyPassword(password, user.passwordHash);
    if (!valid) {
      throw new UnauthorizedException("Kredensial tidak valid");
    }

    return {
      accessToken: this.tokens.sign({ sub: user.id, email: user.email }),
    };
  }
}
