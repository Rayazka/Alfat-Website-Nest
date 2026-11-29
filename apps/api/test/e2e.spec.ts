import { ValidationPipe, type INestApplication } from "@nestjs/common";
import { Test } from "@nestjs/testing";
import { getRepositoryToken } from "@nestjs/typeorm";
import helmet from "helmet";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { ArticlesModule } from "../src/articles/articles.module";
import { AuthModule } from "../src/auth/auth.module";
import { Article } from "../src/database/entities/article.entity";
import { User } from "../src/database/entities/user.entity";

type UserRow = {
  id: string;
  email: string;
  passwordHash: string;
  name: string | null;
};

type ArticleRow = {
  id: string;
  judul: string;
  kategori: string;
  tanggal: string;
  isi: string;
  gambar: string | null;
  dipublikasikan: boolean;
};

function createFakes() {
  const users: UserRow[] = [];
  const articles: ArticleRow[] = [];
  let userSeq = 1;
  let articleSeq = 1;

  const userRepo = {
    findOne: async ({ where }: { where: { email: string } }) =>
      users.find((row) => row.email === where.email) ?? null,
    create: (data: Partial<UserRow>) => ({ ...data }) as UserRow,
    save: async (row: UserRow) => {
      if (!row.id) {
        row.id = `u-${userSeq++}`;
        users.push(row);
      }
      return row;
    },
  };

  const articleRepo = {
    find: async (options?: { where?: { dipublikasikan?: boolean } }) =>
      articles.filter(
        (row) =>
          options?.where?.dipublikasikan === undefined ||
          row.dipublikasikan === options.where.dipublikasikan,
      ),
    findOne: async ({ where }: { where: { id: string } }) =>
      articles.find((row) => row.id === where.id) ?? null,
    create: (data: Partial<ArticleRow>) => ({ ...data }) as ArticleRow,
    save: async (row: ArticleRow) => {
      if (!row.id) {
        row.id = `a-${articleSeq++}`;
        articles.push(row);
      }
      return row;
    },
    remove: async (row: ArticleRow) => {
      const index = articles.indexOf(row);
      if (index >= 0) articles.splice(index, 1);
      return row;
    },
  };

  return { users, articles, userRepo, articleRepo };
}

describe("HTTP E2E dengan repository in-memory", () => {
  let app: INestApplication;
  let base: string;
  const fakes = createFakes();

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AuthModule, ArticlesModule],
    })
      .overrideProvider(getRepositoryToken(User))
      .useValue(fakes.userRepo)
      .overrideProvider(getRepositoryToken(Article))
      .useValue(fakes.articleRepo)
      .compile();

    app = moduleRef.createNestApplication();
    app.use(helmet());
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
  });

  afterAll(async () => {
    await app.close();
  });

  async function req(path: string, init: RequestInit = {}) {
    const headers = new Headers(init.headers);
    if (init.body && !headers.has("Content-Type")) {
      headers.set("Content-Type", "application/json");
    }
    return fetch(`${base}${path}`, { ...init, headers });
  }

  it("register menyimpan hash bcrypt, bukan plaintext", async () => {
    const response = await req("/auth/register", {
      method: "POST",
      body: JSON.stringify({
        email: "admin@alfath.id",
        password: "rahasia123",
        name: "Admin",
      }),
    });
    expect(response.status).toBe(201);
    expect(fakes.users).toHaveLength(1);
    expect(fakes.users[0].passwordHash).toMatch(/^\$2[aby]\$/);
    expect(fakes.users[0].passwordHash).not.toBe("rahasia123");
  });

  it("login menerbitkan accessToken", async () => {
    const response = await req("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email: "admin@alfath.id", password: "rahasia123" }),
    });
    expect(response.status).toBe(200);
    const body = (await response.json()) as { accessToken?: string };
    expect(typeof body.accessToken).toBe("string");
  });

  it("endpoint privat menolak request tanpa token dengan 401", async () => {
    const response = await req("/auth/me");
    expect(response.status).toBe(401);
  });

  it("endpoint privat menolak token tidak valid dengan 401", async () => {
    const response = await req("/auth/me", {
      headers: { Authorization: "Bearer bukan-token" },
    });
    expect(response.status).toBe(401);
  });

  it("endpoint privat menerima Authorization: Bearer yang valid", async () => {
    const login = await req("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email: "admin@alfath.id", password: "rahasia123" }),
    });
    const { accessToken } = (await login.json()) as { accessToken: string };
    const response = await req("/auth/me", {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    expect(response.status).toBe(200);
    expect((await response.json()) as { email: string }).toMatchObject({
      email: "admin@alfath.id",
    });
  });

  it("CRUD artikel hanya bisa ditulis dengan Bearer", async () => {
    const login = await req("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email: "admin@alfath.id", password: "rahasia123" }),
    });
    const { accessToken } = (await login.json()) as { accessToken: string };
    const auth = { Authorization: `Bearer ${accessToken}` };

    const denied = await req("/articles", {
      method: "POST",
      body: JSON.stringify({
        judul: "Kajian Rutin",
        kategori: "Kajian Rutin",
        tanggal: "2026-11-30",
        isi: "Isi kajian",
      }),
    });
    expect(denied.status).toBe(401);

    const created = await req("/articles", {
      method: "POST",
      headers: auth,
      body: JSON.stringify({
        judul: "Kajian Rutin",
        kategori: "Kajian Rutin",
        tanggal: "2026-11-30",
        isi: "Isi kajian",
        dipublikasikan: true,
      }),
    });
    expect(created.status).toBe(201);
    const article = (await created.json()) as { id: string };

    const list = await req("/articles");
    expect(list.status).toBe(200);
    expect(((await list.json()) as unknown[]).length).toBe(1);

    const updated = await req(`/articles/${article.id}`, {
      method: "PATCH",
      headers: auth,
      body: JSON.stringify({ judul: "Kajian Rutin Diperbarui" }),
    });
    expect(updated.status).toBe(200);
    expect(((await updated.json()) as { judul: string }).judul).toBe(
      "Kajian Rutin Diperbarui",
    );

    const deleted = await req(`/articles/${article.id}`, {
      method: "DELETE",
      headers: auth,
    });
    expect(deleted.status).toBe(200);
    expect(fakes.articles).toHaveLength(0);
  });

  it("helmet menyuntik security header", async () => {
    const response = await req("/articles");
    expect(response.headers.get("x-content-type-options")).toBe("nosniff");
    expect(response.headers.get("x-frame-options")).toBe("SAMEORIGIN");
  });

  it("rate limiting login mengembalikan 429 setelah ambang", async () => {
    const statuses: number[] = [];
    for (let i = 0; i < 8; i += 1) {
      const response = await req("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email: "admin@alfath.id", password: "salah" }),
      });
      statuses.push(response.status);
    }
    expect(statuses).toContain(429);
  });
});
