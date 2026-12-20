import { describe, expect, it } from "vitest";
import { JwtService } from "@nestjs/jwt";
import { TokenService } from "./token.service.js";

describe("TokenService", () => {
  const jwt = new JwtService({
    secret: "test-secret",
    signOptions: { expiresIn: "1h" },
  });
  const service = new TokenService(jwt);

  it("menandatangani token yang memuat subjek", () => {
    const token = service.sign({ sub: "u1", email: "admin@alfath.id" });
    expect(typeof token).toBe("string");
    expect(service.verify(token)?.sub).toBe("u1");
  });

  it("mengembalikan null untuk token yang dirusak", () => {
    expect(service.verify("rusak.token.nilai")).toBeNull();
  });
});
