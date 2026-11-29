"use client";

import { useCallback, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Logo } from "@/components/brand/Logo";
import { Badge, Card } from "@/components/ui/display";
import { Alert, EmptyState, Skeleton } from "@/components/ui/feedback";
import { Container } from "@/components/ui/layout";
import { Navbar, type NavItem } from "@/components/ui/navigation";
import { Eyebrow, Heading, Link, Text } from "@/components/ui/typography";
import { api, type ApiError, type Article } from "@/lib/api";

const navItems: NavItem[] = [
  { label: "Beranda", href: "/" },
  { label: "Profil", href: "/#profil" },
  { label: "Artikel", href: "/#artikel" },
  { label: "Dashboard", href: "/dashboard" },
];

export default function ArticleDetailPage() {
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

  return (
    <div className="min-h-screen bg-surface">
      <Navbar
        items={navItems}
        brand={<Logo className="h-9" />}
        action={
          <Link href="/login" className="text-sm font-semibold text-brand">
            Login
          </Link>
        }
      />

      <Container className="py-12">
        {state === "loading" ? (
          <Card className="flex max-w-3xl flex-col gap-4 p-8">
            <Skeleton className="h-6 w-1/4" />
            <Skeleton className="h-10 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
          </Card>
        ) : null}

        {state === "error" ? (
          <Alert
            tone="danger"
            title="Artikel tidak dapat dimuat"
            description={message ?? ""}
          />
        ) : null}

        {state === "ready" && !article ? (
          <EmptyState title="Artikel tidak ditemukan" />
        ) : null}

        {state === "ready" && article ? (
          <article className="max-w-3xl">
            <Link href="/#artikel" className="text-sm font-semibold text-brand">
              ← Kembali ke Artikel
            </Link>
            <Eyebrow className="mt-6 block">{article.kategori}</Eyebrow>
            <Heading level={1} className="mt-2">
              {article.judul}
            </Heading>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <Badge tone={article.dipublikasikan ? "success" : "warning"}>
                {article.dipublikasikan ? "Terbit" : "Draft"}
              </Badge>
              <Text size="sm" tone="muted">{article.tanggal}</Text>
            </div>
            <Card className="mt-8 p-6 sm:p-8">
              <Text className="whitespace-pre-line">{article.isi}</Text>
            </Card>
          </article>
        ) : null}
      </Container>
    </div>
  );
}
