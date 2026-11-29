"use client";

import { useRouter } from "next/navigation";
import { ArticleForm } from "@/components/ArticleForm";
import { Card } from "@/components/ui/display";
import { Container } from "@/components/ui/layout";
import { Eyebrow, Heading, Link } from "@/components/ui/typography";
import { api, type ArticleInput } from "@/lib/api";
import { getToken } from "@/lib/auth";

export default function NewArticlePage() {
  const router = useRouter();

  async function handleSubmit(input: ArticleInput) {
    const token = getToken();
    if (!token) {
      router.replace("/login");
      return;
    }
    await api.createArticle(token, input);
    router.push("/dashboard");
  }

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
        <Card className="mt-6 p-6">
          <ArticleForm submitLabel="Simpan Artikel" onSubmit={handleSubmit} />
        </Card>
      </Container>
    </main>
  );
}
