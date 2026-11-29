"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Alert } from "@/components/ui/feedback";
import { Checkbox, Input, Select, Textarea } from "@/components/ui/form";
import type { ArticleInput } from "@/lib/api";

type ArticleFormProps = {
  initial?: Partial<ArticleInput>;
  submitLabel: string;
  onSubmit: (input: ArticleInput) => Promise<void>;
};

export function ArticleForm({
  initial,
  submitLabel,
  onSubmit,
}: ArticleFormProps) {
  const [judul, setJudul] = useState(initial?.judul ?? "");
  const [kategori, setKategori] = useState(initial?.kategori ?? "");
  const [tanggal, setTanggal] = useState(initial?.tanggal ?? "");
  const [isi, setIsi] = useState(initial?.isi ?? "");
  const [gambar, setGambar] = useState(initial?.gambar ?? "");
  const [dipublikasikan, setDipublikasikan] = useState(
    initial?.dipublikasikan ?? true,
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await onSubmit({
        judul,
        kategori,
        tanggal,
        isi,
        gambar: gambar || undefined,
        dipublikasikan,
      });
    } catch (cause) {
      const failure = cause as { message?: string };
      setError(failure.message ?? "Gagal menyimpan artikel");
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
      {error ? (
        <Alert tone="danger" title="Gagal menyimpan" description={error} />
      ) : null}

      <Input
        id="article-judul"
        label="Judul Artikel"
        placeholder="Contoh: Kajian Rutin Pekanan Mahasiswa"
        value={judul}
        onChange={(event) => setJudul(event.target.value)}
      />

      <Select
        id="article-kategori"
        label="Kategori"
        value={kategori}
        onChange={(event) => setKategori(event.target.value)}
      >
        <option value="">-- Pilih Kategori --</option>
        <option value="Kajian Rutin">Kajian Rutin</option>
        <option value="Berita Kegiatan">Berita Kegiatan</option>
        <option value="Opini & Edukasi">Opini &amp; Edukasi</option>
      </Select>

      <Input
        id="article-tanggal"
        label="Tanggal"
        type="date"
        value={tanggal}
        onChange={(event) => setTanggal(event.target.value)}
      />

      <Textarea
        id="article-isi"
        label="Isi Artikel"
        rows={6}
        placeholder="Tulis isi artikel di sini..."
        value={isi}
        onChange={(event) => setIsi(event.target.value)}
      />

      <Input
        id="article-gambar"
        label="Nama File Gambar (opsional)"
        placeholder="kajian.jpg"
        value={gambar}
        onChange={(event) => setGambar(event.target.value)}
      />

      <Checkbox
        id="article-publish"
        label="Publikasikan sekarang"
        checked={dipublikasikan}
        onChange={(event) => setDipublikasikan(event.target.checked)}
      />

      <div className="flex gap-3 pt-2">
        <Button type="submit" loading={loading}>
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}
