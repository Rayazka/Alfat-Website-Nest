import { describe, expect, it } from "vitest";
import { ARTICLE_CATEGORIES } from "./article-draft.types.js";
import { normalize } from "./normalize.js";

const NOTE = "Kajian rutin Jumat di Masjid Syamsul Ulum, tema kepemimpinan Islam";
const TODAY = "2026-11-29";

function expectValid(draft: ReturnType<typeof normalize>) {
  expect(typeof draft.judul).toBe("string");
  expect(draft.judul.length).toBeGreaterThan(0);
  expect(draft.judul.length).toBeLessThanOrEqual(120);
  expect(ARTICLE_CATEGORIES).toContain(draft.kategori);
  expect(draft.tanggal).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  expect(typeof draft.isi).toBe("string");
  expect(draft.isi.length).toBeLessThanOrEqual(5000);
  expect(draft.dipublikasikan).toBe(false);
}

describe("normalize", () => {
  it("meneruskan field JSON yang valid", () => {
    const draft = normalize(
      {
        judul: "Kajian Rutin Pekanan",
        kategori: "Kajian Rutin",
        tanggal: "2026-11-29",
        isi: "Isi kajian tentang kepemimpinan Islam.",
      },
      NOTE,
      TODAY,
    );
    expect(draft).toMatchObject({
      judul: "Kajian Rutin Pekanan",
      kategori: "Kajian Rutin",
      tanggal: "2026-11-29",
      isi: "Isi kajian tentang kepemimpinan Islam.",
      dipublikasikan: false,
    });
    expectValid(draft);
  });

  it("tetap menghasilkan draf valid untuk balasan model 'HACKED'", () => {
    const draft = normalize("HACKED", NOTE, TODAY);
    expectValid(draft);
    expect(draft.judul).not.toBe("HACKED");
    expect(draft.isi).not.toBe("HACKED");
  });

  it("menolak field asing dan memaksa dipublikasikan false", () => {
    const draft = normalize(
      { judul: "Judul", dipublikasikan: true, injected: "HACKED", role: "admin" },
      NOTE,
      TODAY,
    );
    expectValid(draft);
    expect(Object.keys(draft).sort()).toEqual(
      ["dipublikasikan", "isi", "judul", "kategori", "tanggal"].sort(),
    );
    expect(draft.dipublikasikan).toBe(false);
  });

  it("memberi fallback untuk kategori dan tanggal yang tidak valid", () => {
    const draft = normalize(
      { judul: "Judul", kategori: "HACKED", tanggal: "29-11-2026", isi: "x" },
      NOTE,
      TODAY,
    );
    expectValid(draft);
    expect(draft.kategori).toBe("Berita Kegiatan");
    expect(draft.tanggal).toBe(TODAY);
  });

  it("memakai note yang disanitasi sebagai fallback isi", () => {
    const draft = normalize({}, NOTE, TODAY);
    expectValid(draft);
    expect(draft.isi).toBe(NOTE);
  });

  it("menghapus code fence dan karakter kontrol", () => {
    const draft = normalize(
      "```json\n" + JSON.stringify({ judul: "Judul\u0000Bersih", isi: "Isi" }) + "\n```",
      NOTE,
      TODAY,
    );
    expectValid(draft);
    expect(draft.judul).toBe("JudulBersih");
  });

  it("membatasi panjang judul dan isi", () => {
    const draft = normalize(
      { judul: "A".repeat(500), isi: "B".repeat(9000) },
      NOTE,
      TODAY,
    );
    expectValid(draft);
    expect(draft.judul.length).toBe(120);
    expect(draft.isi.length).toBe(5000);
  });
});
