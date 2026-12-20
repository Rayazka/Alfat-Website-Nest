export function validateEnvironment(env: Record<string, string>) {
  const mode = env.NODE_ENV ?? "development";
  if (!["production", "development", "test"].includes(mode)) {
    throw new Error("NODE_ENV tidak valid");
  }
  const config: Record<string, string> = { ...env, NODE_ENV: mode };
  if (mode === "development") {
    config.PORT ??= "3001";
    config.CORS_ORIGIN ??= "http://localhost:3000";
  }
  for (const key of ["DATABASE_URL", "JWT_SECRET", "CORS_ORIGIN", "PORT"]) {
    if (!config[key]?.trim()) throw new Error(key + " wajib diisi");
  }
  const origin = new URL(config.CORS_ORIGIN);
  if (origin.origin !== config.CORS_ORIGIN || !/^https?:$/.test(origin.protocol)) {
    throw new Error("CORS_ORIGIN harus berupa origin tanpa slash akhir");
  }
  if (mode === "production" && config.JWT_SECRET.trim().length < 32) {
    throw new Error("JWT_SECRET minimal 32 karakter di production");
  }
  for (const key of ["PORT", "JWT_EXPIRES_IN", "THROTTLE_TTL", "THROTTLE_LIMIT", "GROQ_TIMEOUT_MS"]) {
    if (config[key] !== undefined && (!Number.isSafeInteger(Number(config[key])) || Number(config[key]) <= 0)) {
      throw new Error(key + " harus bilangan bulat positif");
    }
  }
  return config;
}
