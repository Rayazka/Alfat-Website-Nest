import { describe, expect, it } from "vitest";
import { PasswordService } from "./password.service.js";

describe("PasswordService", () => {
  const service = new PasswordService();

  it("menghasilkan hash bcrypt yang bukan plaintext", async () => {
    const hash = await service.hashPassword("rahasia123");
    expect(hash).not.toBe("rahasia123");
    expect(hash).toMatch(/^\$2[aby]\$\d{2}\$/);
  });

  it("menerima password yang benar", async () => {
    const hash = await service.hashPassword("rahasia123");
    await expect(service.verifyPassword("rahasia123", hash)).resolves.toBe(true);
  });

  it("menolak password yang salah", async () => {
    const hash = await service.hashPassword("rahasia123");
    await expect(service.verifyPassword("salah", hash)).resolves.toBe(false);
  });
});
