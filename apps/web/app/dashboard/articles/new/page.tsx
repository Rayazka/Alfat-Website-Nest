"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArticleForm } from "@/components/ArticleForm";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/display";
import { Alert } from "@/components/ui/feedback";
import { Textarea } from "@/components/ui/form";
import { Container } from "@/components/ui/layout";
import { Eyebrow, Heading, Link, Text } from "@/components/ui/typography";
import { api, type AiDraft, type ApiError, type ArticleInput } from "@/lib/api";
import { getToken } from "@/lib/auth";

export default function NewArticlePage() {
  const router = useRouter();
  const [note, setNote] = useState("");
  const [draft, setDraft] = useState<AiDraft | null>(null);
  const [draftKey, setDraftKey] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleGenerate() {
    const token = getToken();
    if (!token) {
      router.replace("/login");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const result = await api.aiDraft(token, note);
      setDraft(result);
      setDraftKey((key) => key + 1);
    } catch (cause) {
      const failure = cause as ApiError;
      setError(failure.message ?? "Gagal membuat draf");
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(input: ArticleInput) {
    const token = getToken();
    if (!token) {
      router.replace("/login");
      return;
    }
    await api.createArticle(token, input);
    router.push("/dashboard");
  }

  const initial = draft
    ? {
        judul: draft.judul,
        kategori: draft.kategori,
        tanggal: draft.tanggal,
        isi: draft.isi,
        dipublikasikan: draft.dipublikasikan,
      }
    : undefined;

  return (
    <main className="min-h-screen bg-surface-subtle py-10">
      <Container className="max-w-2xl">
        <Link href="/dashboard" className="text-sm font-semibold text-brand">
          ← Kembali ke Dashboard
        </Link>
        <Eyebrow className="mt-6 block">Artikel Baru</Eyebrow>
        <Heading level={2} className="mt-1">
          Tambah Artikel
        </Heading>

        <Card className="mt-6 flex flex-col gap-4 p-6">
          <div>
            <Eyebrow>Bantuan AI (opsional)</Eyebrow>
            <Text size="sm" tone="muted" className="mt-1">
              Tulis catatan kegiatan sebebasnya. AI hanya mengisi draf, tidak
              menyimpan apa pun.
            </Text>
          </div>

          <Textarea
            id="ai-note"
            label="Catatan kegiatan"
            rows={4}
            placeholder="Contoh: Kajian rutin Jumat di Masjid Syamsul Ulum, tema kepemimpinan Islam, 40 mahasiswa hadir"
            value={note}
            onChange={(event) => setNote(event.target.value)}
          />

          {error ? (
            <Alert tone="danger" title="Draf AI gagal dibuat" description={error} />
          ) : null}

          <div>
            <Button variant="secondary" loading={loading} onClick={handleGenerate}>
              Buat Draf AI
            </Button>
          </div>
        </Card>

        {draft ? (
          <Alert
            tone="info"
            title="Draf AI — belum tersimpan"
            description="Periksa dan ubah isi di bawah, lalu klik Simpan Artikel secara sadar. Tidak ada data yang masuk database sebelum itu."
            className="mt-6"
          />
        ) : null}

        <Card className="mt-6 p-6">
          <ArticleForm
            key={draftKey}
            initial={initial}
            submitLabel="Simpan Artikel"
            onSubmit={handleSubmit}
          />
        </Card>
      </Container>
    </main>
  );
}
