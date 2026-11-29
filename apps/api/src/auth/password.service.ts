import { Injectable } from "@nestjs/common";
import * as bcrypt from "bcryptjs";

@Injectable()
export class PasswordService {
  private readonly rounds = 10;

  hashPassword(plain: string): Promise<string> {
    return bcrypt.hash(plain, this.rounds);
  }

  verifyPassword(plain: string, hash: string): Promise<boolean> {
    return bcrypt.compare(plain, hash);
  }
}
