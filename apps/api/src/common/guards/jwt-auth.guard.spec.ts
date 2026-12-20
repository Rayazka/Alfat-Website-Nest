import { describe, expect, it } from "vitest";
import { UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { JwtAuthGuard } from "./jwt-auth.guard.js";

function contextWith(authorization?: string) {
  const request: Record<string, unknown> = {
    headers: authorization ? { authorization } : {},
  };
  return {
    switchToHttp: () => ({ getRequest: () => request }),
    getRequest: () => request,
  };
}

describe("JwtAuthGuard", () => {
  const jwt = new JwtService({ secret: "test-secret" });
  const guard = new JwtAuthGuard(jwt);

  it("menolak request tanpa header Authorization", () => {
    expect(() => guard.canActivate(contextWith() as never)).toThrow(
      UnauthorizedException,
    );
  });

  it("menolak token Bearer yang tidak valid", () => {
    expect(() =>
      guard.canActivate(contextWith("Bearer bukan-token") as never),
    ).toThrow(UnauthorizedException);
  });

  it("menerima token valid dan menyisipkan user ke request", () => {
    const token = jwt.sign({ sub: "u1", email: "admin@alfath.id" });
    const ctx = contextWith(`Bearer ${token}`);
    expect(guard.canActivate(ctx as never)).toBe(true);
    expect((ctx.getRequest() as { user: { sub: string } }).user.sub).toBe("u1");
  });
});
