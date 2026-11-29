const fs = require("fs");
const { Client } = require("pg");

const lines = fs
  .readFileSync("D:/Project/landing-page-alfath/.env", "utf8")
  .split(/\r?\n/);
const env = {};
for (const line of lines) {
  const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)$/);
  if (match) {
    env[match[1]] = match[2].trim().replace(/^["']|["']$/g, "");
  }
}

(async () => {
  const client = new Client({
    connectionString: env.DATABASE_URL,
    connectionTimeoutMillis: 8000,
  });
  await client.connect();
  const who = await client.query(
    "select current_database() as db, current_user as usr",
  );
  const tables = await client.query(
    "select table_name from information_schema.tables where table_schema = 'public' order by table_name",
  );
  console.log("connected=true db=" + who.rows[0].db + " user=" + who.rows[0].usr);
  console.log("tables=" + JSON.stringify(tables.rows.map((r) => r.table_name)));
  await client.end();
})().catch((error) => {
  console.log("connected=false reason=" + error.code + " " + error.message.split("\n")[0]);
  process.exit(1);
});
