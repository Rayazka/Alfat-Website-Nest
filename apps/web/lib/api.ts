export const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? (process.env.NODE_ENV === "development" ? "http://localhost:3001" : "");

export type Article = {
  id: string;
  judul: string;
  kategori: string;
  tanggal: string;
  isi: string;
  gambar: string | null;
  dipublikasikan: boolean;
  createdAt: string;
  updatedAt: string;
};

export type ApiError = { status: number; message: string };

export type ArticleInput = {
  judul: string;
  kategori: string;
  tanggal: string;
  isi: string;
  gambar?: string;
  dipublikasikan?: boolean;
};

export type AiDraft = {
  judul: string;
  kategori: string;
  tanggal: string;
  isi: string;
  dipublikasikan: false;
};

type RequestOptions = RequestInit & { token?: string };

async function request<T>(
  path: string,
  options: RequestOptions = {},
): Promise<T> {
  const { token, ...init } = options;
  const headers = new Headers(init.headers);
  if (init.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const response = await fetch(`${API_URL}${path}`, { ...init, headers });

  if (!response.ok) {
    let message = `HTTP ${response.status}`;
    const body = (await response.json().catch(() => null)) as {
      message?: string;
    } | null;
    if (body?.message) message = body.message;
    throw { status: response.status, message } satisfies ApiError;
  }

  if (response.status === 204) {
    return undefined as T;
  }
  return (await response.json()) as T;
}

export const api = {
  register: (body: { email: string; password: string; name?: string }) =>
    request<{ id: string; email: string }>("/auth/register", {
      method: "POST",
      body: JSON.stringify(body),
    }),

  login: (body: { email: string; password: string }) =>
    request<{ accessToken: string }>("/auth/login", {
      method: "POST",
      body: JSON.stringify(body),
    }),

  me: (token: string) =>
    request<{ sub: string; email: string }>("/auth/me", { token }),

  articles: () => request<Article[]>("/articles"),

  aiDraft: (token: string, note: string) =>
    request<AiDraft>("/ai/article-draft", {
      method: "POST",
      token,
      body: JSON.stringify({ note }),
    }),

  article: (id: string) => request<Article>(`/articles/${id}`),

  createArticle: (token: string, body: ArticleInput) =>
    request<Article>("/articles", {
      method: "POST",
      token,
      body: JSON.stringify(body),
    }),

  updateArticle: (token: string, id: string, body: Partial<ArticleInput>) =>
    request<Article>(`/articles/${id}`, {
      method: "PATCH",
      token,
      body: JSON.stringify(body),
    }),

  deleteArticle: (token: string, id: string) =>
    request<{ deleted: boolean }>(`/articles/${id}`, {
      method: "DELETE",
      token,
    }),
};
