"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button, IconButton } from "@/components/ui/button";
import { Badge, Card } from "@/components/ui/display";
import { Alert, EmptyState, Skeleton } from "@/components/ui/feedback";
import { Container } from "@/components/ui/layout";
import { Topbar } from "@/components/ui/navigation";
import { Pagination, Table } from "@/components/ui/table";
import { Eyebrow, Heading, Link, Text } from "@/components/ui/typography";
import { api, type ApiError, type Article } from "@/lib/api";
import { clearToken, getToken } from "@/lib/auth";

const PAGE_SIZE = 5;

export default function DashboardPage() {
  const router = useRouter();
  const [articles, setArticles] = useState<Article[]>([]);
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");
  const [message, setMessage] = useState<string | null>(null);
  const [page, setPage] = useState(1);

  const load = useCallback(
    async (token: string) => {
      try {
        const me = await api.me(token);
        setEmail(me.email);
        setArticles(await api.articles());
        setState("ready");
      } catch (cause) {
        const failure = cause as ApiError;
        if (failure.status === 401) {
          clearToken();
          router.replace("/login");
          return;
        }
        setMessage(failure.message ?? "Gagal memuat data");
        setState("error");
      }
    },
    [router],
  );

  useEffect(() => {
    const token = getToken();
    if (!token) {
      router.replace("/login");
      return;
    }
    void Promise.resolve().then(() => load(token));
  }, [load, router]);

  async function handleDelete(id: string) {
    const token = getToken();
    if (!token) {
      router.replace("/login");
      return;
    }
    if (!window.confirm("Hapus artikel ini?")) return;
    try {
      await api.deleteArticle(token, id);
      setArticles((current) => current.filter((item) => item.id !== id));
    } catch (cause) {
      const failure = cause as ApiError;
      setMessage(failure.message ?? "Gagal menghapus artikel");
      setState("error");
    }
  }

  function handleLogout() {
    clearToken();
    router.push("/login");
  }

  const totalPages = Math.max(1, Math.ceil(articles.length / PAGE_SIZE));
  const visible = articles.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div className="min-h-screen bg-surface-subtle">
      <Topbar
        title="Dashboard Admin"
        trailing={
          <div className="flex items-center gap-3">
            <Text size="xs" tone="muted" className="hidden sm:block">
              {email}
            </Text>
            <Button size="sm" variant="secondary" onClick={handleLogout}>
              Keluar
            </Button>
          </div>
        }
      />

      <Container className="py-10">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <Eyebrow>Kelola Konten</Eyebrow>
            <Heading level={2} className="mt-1">
              Data Artikel
            </Heading>
            <Text size="sm" tone="muted">
              Tambah, ubah, dan hapus artikel LDK Al-Fath.
            </Text>
          </div>
          <Link
            href="/dashboard/articles/new"
            className="inline-flex h-10 items-center justify-center rounded-control bg-brand px-4 text-sm font-semibold text-on-brand no-underline hover:bg-brand-strong hover:text-on-brand hover:no-underline"
          >
            + Tambah Artikel
          </Link>
        </div>

        {message ? (
          <Alert tone="danger" title="Terjadi kesalahan" description={message} className="mb-4" />
        ) : null}

        {state === "loading" ? (
          <Card className="flex flex-col gap-3 p-5">
            <Skeleton className="h-5 w-1/3" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
          </Card>
        ) : null}

        {state === "ready" && articles.length === 0 ? (
          <EmptyState
            title="Belum ada artikel"
            description="Mulai dengan menambahkan artikel pertama."
            action={
              <Link href="/dashboard/articles/new" className="font-semibold text-brand">
                Tambah Artikel
              </Link>
            }
          />
        ) : null}

        {state === "ready" && articles.length > 0 ? (
          <>
            <Table caption="Daftar artikel">
              <thead className="bg-[var(--c-table-header-bg)]">
                <tr>
                  <th scope="col" className="px-4 py-3 text-xs font-bold text-ink">Judul</th>
                  <th scope="col" className="px-4 py-3 text-xs font-bold text-ink">Kategori</th>
                  <th scope="col" className="px-4 py-3 text-xs font-bold text-ink">Tanggal</th>
                  <th scope="col" className="px-4 py-3 text-xs font-bold text-ink">Status</th>
                  <th scope="col" className="px-4 py-3 text-xs font-bold text-ink">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {visible.map((article) => (
                  <tr key={article.id} className="border-t border-[var(--c-table-row-border)]">
                    <td className="px-4 py-3 text-sm font-medium text-ink">{article.judul}</td>
                    <td className="px-4 py-3"><Badge tone="strong">{article.kategori}</Badge></td>
                    <td className="px-4 py-3 text-sm text-muted">{article.tanggal}</td>
                    <td className="px-4 py-3">
                      <Badge tone={article.dipublikasikan ? "success" : "warning"}>
                        {article.dipublikasikan ? "Terbit" : "Draft"}
                      </Badge>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <Link href={`/dashboard/articles/${article.id}`} className="text-xs font-semibold text-brand">
                          Ubah
                        </Link>
                        <IconButton
                          label={`Hapus ${article.judul}`}
                          variant="ghost"
                          size="sm"
                          onClick={() => void handleDelete(article.id)}
                        >
                          ×
                        </IconButton>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
            <div className="mt-5 flex justify-center">
              <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
            </div>
          </>
        ) : null}
      </Container>
    </div>
  );
}
