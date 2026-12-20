import { ValidationPipe, type INestApplication } from "@nestjs/common";
import { Test } from "@nestjs/testing";
import { getRepositoryToken } from "@nestjs/typeorm";
import { JwtService } from "@nestjs/jwt";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { AiModule } from "./ai.module";
import { AuthModule } from "../auth/auth.module";
import { User } from "../database/entities/user.entity";

const NOTE =
  "Kajian rutin Jumat di Masjid Syamsul Ulum membahas kepemimpinan Islam";

describe("POST /ai/article-draft", () => {
  let app: INestApplication;
  let base: string;
  let token: string;
  let originalKey: string | undefined;

  beforeAll(async () => {
    originalKey = process.env.GROQ_API_KEY;
    process.env.GROQ_API_KEY = "";

    const moduleRef = await Test.createTestingModule({
      imports: [AuthModule, AiModule],
    })
      .overrideProvider(getRepositoryToken(User))
      .useValue({ findOne: async () => null })
      .compile();

    app = moduleRef.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );
    await app.listen(0);
    const address = app.getHttpServer().address();
    const port =
      typeof address === "object" && address !== null ? address.port : 0;
    base = `http://127.0.0.1:${port}`;
    token = app.get(JwtService).sign({
      sub: "u1",
      email: "admin@alfath.id",
    });
  });

  afterAll(async () => {
    if (originalKey === undefined) {
      delete process.env.GROQ_API_KEY;
    } else {
      process.env.GROQ_API_KEY = originalKey;
    }
    await app.close();
  });

  async function post(body: unknown, authorization?: string) {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };
    if (authorization) headers.Authorization = authorization;
    return fetch(`${base}/ai/article-draft`, {
      method: "POST",
      headers,
      body: JSON.stringify(body),
    });
  }

  it("menolak request tanpa token dengan 401", async () => {
    const response = await post({ note: NOTE });
    expect(response.status).toBe(401);
  });

  it("menolak input pendek dengan 400 sebelum memanggil model", async () => {
    const response = await post({ note: "pendek" }, `Bearer ${token}`);
    expect(response.status).toBe(400);
  });

  it("membalas pesan jelas saat API key kosong, bukan crash", async () => {
    process.env.GROQ_API_KEY = "";
    const response = await post({ note: NOTE }, `Bearer ${token}`);
    const body = (await response.json()) as { message?: string };
    expect(response.status).toBe(503);
    expect(body.message).toBe("Layanan AI belum dikonfigurasi");
  });

  it("membalas pesan jelas saat API key dirusak, tanpa membocorkan key", async () => {
    process.env.GROQ_API_KEY = "gsk_key_rusak_untuk_pengujian";
    const response = await post({ note: NOTE }, `Bearer ${token}`);
    const body = (await response.json()) as { message?: string };
    expect([502, 503]).toContain(response.status);
    expect(body.message).toContain("Layanan AI");
    expect(JSON.stringify(body)).not.toContain("gsk_key_rusak_untuk_pengujian");
  });
});
