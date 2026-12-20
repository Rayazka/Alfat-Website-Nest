"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Masthead } from "@/components/Journal";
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
    <div className="min-h-screen bg-surface-subtle">
      <Masthead>
        <Link href="/dashboard">← Dashboard</Link>
      </Masthead>
      <main className="journal-editor">
        <Container className="compose">
          <div className="editor-title">
            <Eyebrow>Redaksi Al-Fath</Eyebrow>
            <Heading level={1} className="mt-1">
              Tulis artikel
            </Heading>
          </div>

          <Card className="assist mt-6 flex flex-col gap-4 p-6">
            <div>
              <Eyebrow>Asisten penulisan AI</Eyebrow>
              <Text size="sm" tone="muted" className="mt-1">
                Masukkan catatan kegiatan untuk mengisi formulir di bawah. Periksa draf sebelum
                menyimpannya.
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

            {error ? <Alert tone="danger" title="Draf AI gagal dibuat" description={error} /> : null}

            <div>
              <Button variant="secondary" loading={loading} onClick={handleGenerate}>
                Buat Draf AI
              </Button>
            </div>
          </Card>

          <div className="manuscript">
            {draft ? (
              <Alert
                tone="info"
                title="Draf AI — belum tersimpan"
                description="Tinjau isi artikel, lalu pilih Simpan Artikel saat sudah siap."
                className="mt-6 mb-4 lg:mt-0"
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
          </div>
        </Container>
      </main>
    </div>
  );
}
