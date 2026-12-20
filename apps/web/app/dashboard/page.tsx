"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button, IconButton } from "@/components/ui/button";
import { Badge, Card } from "@/components/ui/display";
import { Alert, EmptyState, Skeleton } from "@/components/ui/feedback";
import { Container } from "@/components/ui/layout";
import { Masthead } from "@/components/Journal";
import { Pagination } from "@/components/ui/table";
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
  const [search, setSearch] = useState("");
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

  const filtered = articles.filter(({ judul, kategori }) =>
    [judul, kategori].some((value) => value.toLowerCase().includes(search.trim().toLowerCase())),
  );
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(totalPages, page);
  const visible = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  return (
    <div className="min-h-screen bg-surface-subtle">
      <Masthead>
        <Text size="xs" tone="muted" className="hidden sm:block">
          {email}
        </Text>
        <Button size="sm" variant="secondary" onClick={handleLogout}>
          Keluar
        </Button>
      </Masthead>

      <Container className="journal-desk py-10">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-3">
          <div>
            <Eyebrow>Redaksi Al-Fath</Eyebrow>
            <Heading level={1} className="mt-1">
              Meja redaksi
            </Heading>
            <Text size="sm" tone="muted">
              Kelola tulisan dan kabar kegiatan yang sudah terbit.
            </Text>
          </div>
          <Link
            href="/dashboard/articles/new"
            className="inline-flex h-12 items-center justify-center rounded-full bg-brand px-6 text-sm font-semibold text-on-brand no-underline hover:bg-brand-strong hover:text-on-brand hover:no-underline"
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
            title="Belum ada artikel terbit"
            description="Tulis artikel pertama atau buat draf dari catatan kegiatan dengan bantuan AI."
            action={
              <Link href="/dashboard/articles/new" className="font-semibold text-brand">
                Tambah Artikel
              </Link>
            }
          />
        ) : null}

        {state === "ready" && articles.length > 0 ? (
          <>
            <div className="desk-tools">
              <h2>
                Artikel terbit <span>({filtered.length})</span>
              </h2>
              <input
                type="search"
                aria-label="Cari judul atau kategori"
                placeholder="Cari judul atau kategori"
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setPage(1);
                }}
              />
            </div>
            <ul>
              {visible.map((article) => (
                <li className="desk-entry" key={article.id}>
                  <div>
                    <Badge tone="neutral">{article.kategori}</Badge>
                    <time className="ml-3 text-xs text-muted">{article.tanggal}</time>
                    <h3>
                      <Link href={`/artikel/${article.id}`}>{article.judul}</Link>
                    </h3>
                  </div>
                  <div className="flex items-center gap-4">
                    <Link href={`/dashboard/articles/${article.id}`} className="text-sm font-semibold">
                      Sunting
                    </Link>
                    <IconButton
                      label={`Hapus ${article.judul}`}
                      variant="ghost"
                      onClick={() => void handleDelete(article.id)}
                    >
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7" />
                      </svg>
                    </IconButton>
                  </div>
                </li>
              ))}
            </ul>
            {!visible.length && <p className="py-8">Tidak ada artikel yang cocok.</p>}
            {totalPages > 1 && (
              <div className="mt-6 flex justify-center">
                <Pagination page={current} totalPages={totalPages} onPageChange={setPage} />
              </div>
            )}
          </>
        ) : null}
      </Container>
    </div>
  );
}
