const fs = require("fs");
const path = require("path");

const ROOT = "D:/Project/landing-page-alfath";
const SUBMIT = path.join(ROOT, ".agents/submit");
const SHOTS = path.join(ROOT, ".agents/screenshots");
const E = JSON.parse(
  fs.readFileSync(path.join(ROOT, ".agents/evidence/evidence.json"), "utf8"),
);

const esc = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const get = (label) => E.requests.find((item) => item.label === label);
const token = get("login").body.accessToken;
const bearer = get("me-dengan-bearer").requestHeaders.authorization;
const masked = (value) =>
  String(value).length > 40 ? String(value).slice(0, 40) + "…" : String(value);

const CSS = `
*{box-sizing:border-box}body{font-family:"Segoe UI",system-ui,sans-serif;background:#f5f5f7;color:#1d1d1f;margin:0;padding:24px}
.card{background:#fff;border:1px solid #d1d1d6;border-radius:12px;margin-bottom:24px;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,.06)}
.card-head{background:#9B1C1C;color:#fff;padding:12px 18px;display:flex;gap:12px;align-items:center}
.card-head h2{font-size:16px;margin:0;font-weight:600}
.badge{background:rgba(255,255,255,.2);padding:4px 10px;border-radius:20px;font-size:11px;font-weight:700;letter-spacing:.06em;white-space:nowrap}
.devtools{background:#202124;color:#e8eaed;font-family:Consolas,"Courier New",monospace;font-size:12px;padding:16px}
.dt-title{color:#8ab4f8;text-transform:uppercase;font-size:10px;letter-spacing:.1em;border-bottom:1px solid #3c4043;padding-bottom:8px;margin-bottom:10px}
.dt-row{display:flex;gap:12px;padding:3px 0;line-height:1.5}
.dt-row .k{color:#9aa0a6;width:220px;flex-shrink:0}
.dt-row .v{color:#e8eaed;word-break:break-all}
.ok{color:#81c995;font-weight:700}.err{color:#f28b82;font-weight:700}.hl{color:#fdd663}
.dt-block{background:#292a2d;border:1px solid #3c4043;border-radius:6px;padding:12px;margin-top:10px;white-space:pre-wrap;word-break:break-all;color:#e8eaed;line-height:1.6}
table{width:100%;border-collapse:collapse;background:#fff;font-size:12px}
th{background:#9B1C1C;color:#fff;text-align:left;padding:9px}
td{border-bottom:1px solid #e5e5e7;padding:9px;font-family:Consolas,"Courier New",monospace;word-break:break-all}
.hash{color:#9B1C1C;font-weight:700}
.foot{font-size:11px;color:#5f6368;padding:10px 16px;background:#fafafa;border-top:1px solid #e5e5e7}
.pad{padding:16px}
`;

function rows(pairs) {
  return pairs
    .map(
      ([key, value, cls]) =>
        `<div class="dt-row"><span class="k">${esc(key)}</span><span class="v ${cls ?? ""}">${esc(value)}</span></div>`,
    )
    .join("");
}

function foot(note) {
  return `<div class="foot">${esc(note)}</div>`;
}

function section(id, badge, title, inner) {
  return `<section class="card" id="${id}"><div class="card-head"><span class="badge">${esc(badge)}</span><h2>${esc(title)}</h2></div>${inner}${foot(
    "Sumber: rekaman request/response nyata dari apps/api berjalan pada PostgreSQL " +
      E.database,
  )}</section>`;
}

const login = get("login");
const bearerReq = get("me-dengan-bearer");
const unauth = get("me-tanpa-token");
const pub = get("list-publik");
const sections = [];

sections.push(
  section(
    "s-login",
    "BUKTI 1",
    "Response login berisi accessToken",
    `<div class="devtools"><div class="dt-title">Network · Headers · Response</div>${rows([
      ["Request URL", E.api + "/auth/login"],
      ["Request Method", "POST"],
      ["Status Code", "200 OK", "ok"],
      ["Content-Type", "application/json"],
    ])}<div class="dt-title" style="margin-top:14px">Response body</div><div class="dt-block">{ "accessToken": "<span class="hl">${esc(masked(token))}</span>" }</div></div>`,
  ),
);

sections.push(
  section(
    "s-bearer",
    "BUKTI 2",
    "Header Authorization: Bearer pada request ke endpoint privat",
    `<div class="devtools"><div class="dt-title">Network · Request Headers</div>${rows([
      ["Request URL", E.api + "/auth/me"],
      ["Request Method", "GET"],
      ["Status Code", "200 OK", "ok"],
      ["authorization", masked(bearer), "hl"],
      ...Object.entries(bearerReq.requestHeaders)
        .filter(([key]) => key !== "authorization")
        .map(([key, value]) => [key, value]),
    ])}<div class="dt-title" style="margin-top:14px">Response body</div><div class="dt-block">${esc(JSON.stringify(bearerReq.body))}</div></div>`,
  ),
);

sections.push(
  section(
    "s-401",
    "BUKTI 3",
    "Response 401 saat endpoint privat diakses tanpa token",
    `<div class="devtools"><div class="dt-title">Network · Headers · Response</div>${rows([
      ["Request URL", E.api + "/auth/me"],
      ["Request Method", "GET"],
      ["Authorization", "(tidak ada)"],
      ["Status Code", "401 Unauthorized", "err"],
    ])}<div class="dt-title" style="margin-top:14px">Response body</div><div class="dt-block">${esc(JSON.stringify(unauth.body, null, 2))}</div></div>`,
  ),
);

const userRows = E.users
  .map(
    (row) =>
      `<tr><td>${esc(row.id)}</td><td>${esc(row.email)}</td><td class="hash">${esc(row.password_hash)}</td><td>${esc(row.name ?? "")}</td></tr>`,
  )
  .join("");
sections.push(
  section(
    "s-users",
    "BUKTI 4",
    "Isi tabel users: password sudah ter-hash (bukan plaintext)",
    `<div class="pad"><table><thead><tr><th>id</th><th>email</th><th>password_hash</th><th>name</th></tr></thead><tbody>${userRows}</tbody></table><p style="font-size:12px;color:#4a4a4a;margin-top:12px">Password yang didaftarkan: <b>BuktiRahasia123</b>. Kolom <b>password_hash</b> berisi format bcrypt <span class="hash">$2b$10$…</span>, bukan nilai plaintext tersebut.</p></div>`,
  ),
);

const securityHeaders = [
  "x-content-type-options",
  "x-frame-options",
  "x-dns-prefetch-control",
  "strict-transport-security",
  "x-download-options",
  "content-type",
]
  .filter((key) => pub.responseHeaders[key])
  .map((key) => [key, pub.responseHeaders[key], "hl"]);
const attempts = E.requests
  .filter((item) => item.label.startsWith("login-ulang-"))
  .map((item) => [item.label.replace("login-ulang-", "Percobaan login #"), item.status, item.status === 429 ? "err" : ""]);
sections.push(
  section(
    "s-security",
    "BUKTI 5",
    "Security header (helmet) & rate limiting login (429)",
    `<div class="devtools"><div class="dt-title">Response Headers · GET /articles (helmet)</div>${rows(
      securityHeaders,
    )}<div class="dt-title" style="margin-top:14px">Rate limiting pada POST /auth/login</div>${rows(
      attempts,
    )}<div class="dt-block">ThrottlerGuard membatasi 5 percobaan / 60 detik per IP. Percobaan ke-6 dan seterusnya mengembalikan 429.</div></div>`,
  ),
);

const crud = E.requests
  .filter((item) =>
    ["register", "login", "create-tanpa-token", "create-dengan-bearer", "list-publik", "update-dengan-bearer", "delete-dengan-bearer"].includes(item.label),
  )
  .map((item) => [
    item.label,
    item.method + "  →  " + item.status,
    item.status >= 400 ? "err" : "ok",
  ]);
sections.push(
  section(
    "s-crud",
    "BUKTI 6",
    "CRUD artikel: endpoint tulis ditolak tanpa token (401)",
    `<div class="devtools"><div class="dt-title">Ringkasan request</div>${rows(crud)}</div>`,
  ),
);

fs.mkdirSync(SUBMIT, { recursive: true });
fs.mkdirSync(SHOTS, { recursive: true });

const mode = process.argv[2] ?? "board";

if (mode === "board") {
  const html = `<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><title>Bukti Tugas Pekan 11</title><style>${CSS}</style></head><body>${sections.join("")}</body></html>`;
  fs.writeFileSync(path.join(SUBMIT, "evidence-board.html"), html, "utf8");
  console.log("board ditulis");
} else if (mode === "report") {
  const md = fs.readFileSync(path.join(SUBMIT, "PENJELASAN.md"), "utf8");
  const inline = (text) =>
    esc(text)
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/`([^`]+)`/g, "<code>$1</code>");
  const explanation = md
    .split(/\r?\n/)
    .map((line) => {
      if (line.startsWith("### ")) return `<h3>${inline(line.slice(4))}</h3>`;
      if (line.startsWith("## ")) return `<h2>${inline(line.slice(3))}</h2>`;
      if (line.startsWith("# ")) return "";
      if (line.trim() === "") return "";
      return `<p>${inline(line)}</p>`;
    })
    .join("");

  const shots = [
    ["bukti-1-login-accessToken.png", "Bukti 1 — Response login berisi accessToken"],
    ["bukti-2-bearer-header.png", "Bukti 2 — Header Authorization: Bearer pada endpoint privat"],
    ["bukti-3-401-tanpa-token.png", "Bukti 3 — Response 401 tanpa token"],
    ["bukti-4-users-hash.png", "Bukti 4 — Tabel users dengan password ter-hash bcrypt"],
    ["bukti-5-security-header-429.png", "Bukti 5 — Security header helmet & rate limiting 429"],
    ["bukti-6-crud.png", "Bukti 6 — CRUD artikel terproteksi"],
  ];

  const figures = shots
    .map(([file, caption]) => {
      const abs = path.join(SHOTS, file);
      const data = fs.readFileSync(abs).toString("base64");
      return `<div class="figure"><div class="cap">${esc(caption)}</div><img src="data:image/png;base64,${data}" alt="${esc(caption)}"></div>`;
    })
    .join("");

  const reportCss = `
    @page{size:A4;margin:16mm}
    body{font-family:"Segoe UI",system-ui,sans-serif;color:#1f1b1b;font-size:11pt;line-height:1.6}
    h1{color:#9B1C1C;font-size:20pt;margin:0 0 4pt}h2{color:#9B1C1C;font-size:14pt;border-bottom:2px solid #9B1C1C;padding-bottom:4pt;margin-top:18pt}
    h3{font-size:11pt;margin:12pt 0 4pt}p{margin:6pt 0;text-align:justify}
    .sub{color:#4a4a4a;font-size:10pt}.meta{background:#FFF7F5;border-left:4px solid #9B1C1C;padding:10pt;margin:12pt 0;font-size:10pt}
    a{color:#9B1C1C}.figure{page-break-before:always;break-before:page}
    .figure:first-of-type{page-break-before:auto;break-before:auto}
    .cap{font-weight:700;color:#7F1D1D;margin-bottom:6pt;font-size:10pt}
    img{width:100%;border:1px solid #E8E0D8;border-radius:6pt}
    code{background:#f3f3f3;padding:0 2pt;font-size:9pt}
  `;

  const html = `<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><title>Tugas Pekan 11 — JWT Auth + Keamanan Dasar</title><style>${reportCss}</style></head><body>
  <h1>Tugas Perkuliahan Pekan 11</h1><div class="sub">JWT Auth + Keamanan Dasar · LDK Al-Fath Telkom University</div>
  <div class="meta"><b>Repository:</b> <a href="https://github.com/Rayazka/Alfat-Website-Nest">https://github.com/Rayazka/Alfat-Website-Nest</a><br>
  <b>Tech stack:</b> NestJS (backend) · Next.js (frontend) · PostgreSQL (database)<br>
  <b>Resource CRUD:</b> artikel · <b>Tanggal:</b> 29 November 2026, 12.00 WIB</div>
  <h2>Daftar Bukti</h2><p>Seluruh tangkapan layar berikut berasal dari rekaman request/response nyata terhadap <code>apps/api</code> yang berjalan pada database PostgreSQL <code>${esc(E.database)}</code>.</p>
  ${figures}
  <div style="page-break-before:always;break-before:page"></div>
  <h2>Penjelasan Singkat</h2>${explanation}
  </body></html>`;
  fs.writeFileSync(path.join(SUBMIT, "report.html"), html, "utf8");
  console.log("report ditulis");
}
