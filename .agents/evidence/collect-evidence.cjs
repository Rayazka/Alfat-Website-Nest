const fs = require("fs");
const path = require("path");
const { Client } = require("pg");

const ROOT = "D:/Project/landing-page-alfath";
const OUT = path.join(ROOT, ".agents", "evidence");
fs.mkdirSync(OUT, { recursive: true });

function loadEnv() {
  const lines = fs
    .readFileSync(path.join(ROOT, ".env"), "utf8")
    .split(/\r?\n/);
  const env = {};
  for (const line of lines) {
    const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)$/);
    if (match) {
      env[match[1]] = match[2].trim().replace(/^["']|["']$/g, "");
    }
  }
  return env;
}

const env = loadEnv();
const API = env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001";

async function capture(label, url, options = {}) {
  const headers = new Headers(options.headers ?? {});
  if (options.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  const started = Date.now();
  const response = await fetch(url, { ...options, headers });
  const text = await response.text();
  let body;
  try {
    body = JSON.parse(text);
  } catch {
    body = text;
  }
  const entry = {
    label,
    method: options.method ?? "GET",
    url,
    requestHeaders: Object.fromEntries(headers.entries()),
    status: response.status,
    responseHeaders: Object.fromEntries(response.headers.entries()),
    body,
    durationMs: Date.now() - started,
  };
  console.log(`${label}: ${entry.status}`);
  return entry;
}

const jsonHeaders = { "Content-Type": "application/json" };

(async () => {
  const client = new Client({
    connectionString: env.DATABASE_URL,
    connectionTimeoutMillis: 8000,
  });
  await client.connect();
  const who = await client.query(
    "select current_database() as db, current_user as usr",
  );
  console.log("DB terhubung: " + who.rows[0].db);

  const email = `bukti.${Date.now()}@alfath.id`;
  const password = "BuktiRahasia123";
  const evidence = {
    generatedAt: new Date().toISOString(),
    api: API,
    database: who.rows[0].db,
    email,
    requests: [],
  };

  evidence.requests.push(
    await capture("register", `${API}/auth/register`, {
      method: "POST",
      headers: jsonHeaders,
      body: JSON.stringify({ email, password, name: "Bukti Tugas" }),
    }),
  );

  const login = await capture("login", `${API}/auth/login`, {
    method: "POST",
    headers: jsonHeaders,
    body: JSON.stringify({ email, password }),
  });
  evidence.requests.push(login);
  const token = login.body?.accessToken;
  if (typeof token !== "string") {
    throw new Error("accessToken tidak ditemukan pada response login");
  }

  evidence.requests.push(
    await capture("me-tanpa-token", `${API}/auth/me`),
  );

  evidence.requests.push(
    await capture("me-dengan-bearer", `${API}/auth/me`, {
      headers: { Authorization: `Bearer ${token}` },
    }),
  );

  const articleBody = JSON.stringify({
    judul: "Kajian Rutin Pekanan Mahasiswa",
    kategori: "Kajian Rutin",
    tanggal: "2026-11-29",
    isi: "Isi artikel bukti tugas pekan 11.",
    dipublikasikan: true,
  });

  evidence.requests.push(
    await capture("create-tanpa-token", `${API}/articles`, {
      method: "POST",
      headers: jsonHeaders,
      body: articleBody,
    }),
  );

  const created = await capture("create-dengan-bearer", `${API}/articles`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, ...jsonHeaders },
    body: articleBody,
  });
  evidence.requests.push(created);
  const articleId = created.body?.id;

  evidence.requests.push(
    await capture("list-publik", `${API}/articles`),
  );

  if (articleId) {
    evidence.requests.push(
      await capture("update-dengan-bearer", `${API}/articles/${articleId}`, {
        method: "PATCH",
        headers: { Authorization: `Bearer ${token}`, ...jsonHeaders },
        body: JSON.stringify({ judul: "Kajian Rutin Diperbarui" }),
      }),
    );
    evidence.requests.push(
      await capture("delete-dengan-bearer", `${API}/articles/${articleId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      }),
    );
  }

  for (let index = 1; index <= 7; index += 1) {
    evidence.requests.push(
      await capture(`login-ulang-${index}`, `${API}/auth/login`, {
        method: "POST",
        headers: jsonHeaders,
        body: JSON.stringify({ email, password: "password-salah" }),
      }),
    );
  }

  const users = await client.query(
    "select id, email, password_hash, name, created_at from users order by created_at desc limit 5",
  );
  evidence.users = users.rows;

  const tables = await client.query(
    "select table_name from information_schema.tables where table_schema = 'public' order by table_name",
  );
  evidence.tables = tables.rows.map((row) => row.table_name);

  fs.writeFileSync(
    path.join(OUT, "evidence.json"),
    JSON.stringify(evidence, null, 2),
  );
  console.log("Bukti tersimpan: .agents/evidence/evidence.json");
  await client.end();
})().catch((error) => {
  console.log("GAGAL: " + error.message.split("\n")[0]);
  process.exit(1);
});
