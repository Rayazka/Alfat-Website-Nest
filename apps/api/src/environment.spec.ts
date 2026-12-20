import { describe, expect, it } from "vitest";
import { validateEnvironment } from "./environment.js";

describe("database selection", () => {
  const env = {
    JWT_SECRET: "x".repeat(32),
    DATABASE_URL: "postgres://localhost/alfath",
    ALFATH_DATABASE_URL: "postgres://db.example.org/alfath",
  };

  it("uses the Neon binding in production", () => {
    expect(validateEnvironment({ ...env, NODE_ENV: "production" }).DATABASE_URL)
      .toBe(env.ALFATH_DATABASE_URL);
  });

  it("keeps development synchronization on the local database", () => {
    expect(validateEnvironment({ ...env, NODE_ENV: "development" }).DATABASE_URL)
      .toBe(env.DATABASE_URL);
  });
});
