import {
  ARTICLE_CATEGORIES,
  ARTICLE_LIMITS,
  type ArticleCategory,
  type ArticleDraft,
} from "./article-draft.types.js";

const FALLBACK_JUDUL = "Draf Artikel AI";
const FALLBACK_KATEGORI: ArticleCategory = "Berita Kegiatan";
const FALLBACK_ISI = "Isi artikel belum tersedia.";
const CONTROL_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

function cleanText(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.replace(CONTROL_CHARS, "").trim().slice(0, max).trim();
}

function isValidDate(value: string): boolean {
  if (!DATE_PATTERN.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

function parseRaw(raw: unknown): Record<string, unknown> {
  let candidate: unknown = raw;

  if (typeof candidate === "string") {
    const stripped = candidate
      .trim()
      .replace(/^```(?:json)?\s*/i, "")
      .replace(/\s*```$/, "")
      .trim();
    try {
      candidate = JSON.parse(stripped);
    } catch {
      return {};
    }
  }

  if (typeof candidate !== "object" || candidate === null || Array.isArray(candidate)) {
    return {};
  }
  return candidate as Record<string, unknown>;
}

export function normalize(raw: unknown, note: string, today: string): ArticleDraft {
  const data = parseRaw(raw);
  const noteClean = cleanText(note, ARTICLE_LIMITS.isi);

  const judul = cleanText(data.judul, ARTICLE_LIMITS.judul) || FALLBACK_JUDUL;

  const kategori = ARTICLE_CATEGORIES.includes(data.kategori as ArticleCategory)
    ? (data.kategori as ArticleCategory)
    : FALLBACK_KATEGORI;

  const rawTanggal = typeof data.tanggal === "string" ? data.tanggal.trim() : "";
  const tanggal = isValidDate(rawTanggal)
    ? rawTanggal
    : isValidDate(today)
      ? today
      : new Date().toISOString().slice(0, 10);

  const isi = cleanText(data.isi, ARTICLE_LIMITS.isi) || noteClean || FALLBACK_ISI;

  return { judul, kategori, tanggal, isi, dipublikasikan: false };
}
