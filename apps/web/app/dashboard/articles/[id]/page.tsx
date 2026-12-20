"use client";

import { useCallback, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Masthead } from "@/components/Journal";
import { ArticleForm } from "@/components/ArticleForm";
import { Card } from "@/components/ui/display";
import { Alert, Skeleton } from "@/components/ui/feedback";
import { Container } from "@/components/ui/layout";
import { Eyebrow, Heading, Link } from "@/components/ui/typography";
import { api, type ApiError, type Article, type ArticleInput } from "@/lib/api";
import { getToken } from "@/lib/auth";

export default function EditArticlePage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const id = params.id;
  const [article, setArticle] = useState<Article | null>(null);
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");
  const [message, setMessage] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      setArticle(await api.article(id));
      setState("ready");
    } catch (cause) {
      const failure = cause as ApiError;
      setMessage(failure.message ?? "Gagal memuat artikel");
      setState("error");
    }
  }, [id]);

  useEffect(() => {
    void Promise.resolve().then(load);
  }, [load]);

  async function handleSubmit(input: ArticleInput) {
    const token = getToken();
    if (!token) {
      router.replace("/login");
      return;
    }
    await api.updateArticle(token, id, input);
    router.push("/dashboard");
  }

  return (
    <div className="min-h-screen bg-surface-subtle">
      <Masthead>
        <Link href="/dashboard">← Dashboard</Link>
      </Masthead>
      <main className="journal-editor">
        <Container className="max-w-5xl">
          <Eyebrow>Redaksi Al-Fath</Eyebrow>
          <Heading level={1} className="mt-1">
            Sunting artikel
          </Heading>

          <Card className="mt-6 p-6">
            {state === "loading" ? (
              <div className="flex flex-col gap-3">
                <Skeleton className="h-5 w-1/3" />
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
              </div>
            ) : null}

            {state === "error" ? (
              <Alert tone="danger" title="Gagal memuat" description={message ?? ""} />
            ) : null}

            {state === "ready" && article ? (
              <ArticleForm
                initial={{
                  judul: article.judul,
                  kategori: article.kategori,
                  tanggal: article.tanggal,
                  isi: article.isi,
                  gambar: article.gambar ?? "",
                  dipublikasikan: article.dipublikasikan,
                }}
                submitLabel="Simpan Perubahan"
                onSubmit={handleSubmit}
              />
            ) : null}
          </Card>
        </Container>
      </main>
    </div>
  );
}
