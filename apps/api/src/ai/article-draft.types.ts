export const ARTICLE_CATEGORIES = [
  "Kajian Rutin",
  "Berita Kegiatan",
  "Opini & Edukasi",
] as const;

export type ArticleCategory = (typeof ARTICLE_CATEGORIES)[number];

export type ArticleDraft = {
  judul: string;
  kategori: ArticleCategory;
  tanggal: string;
  isi: string;
  dipublikasikan: false;
};

export const ARTICLE_LIMITS = {
  judul: 120,
  isi: 5000,
} as const;
