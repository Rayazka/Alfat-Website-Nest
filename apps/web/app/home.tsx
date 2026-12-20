"use client";

import { useCallback, useEffect, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { Badge, Card } from "@/components/ui/display";
import { Alert, EmptyState, Skeleton } from "@/components/ui/feedback";
import { Container } from "@/components/ui/layout";
import { Navbar, type NavItem } from "@/components/ui/navigation";
import { Eyebrow, Heading, Link, Text } from "@/components/ui/typography";
import { api, type ApiError, type Article } from "@/lib/api";

const navItems: NavItem[] = [
  { label: "Beranda", href: "/", active: true },
  { label: "Profil", href: "#profil" },
  { label: "Artikel", href: "#artikel" },
  { label: "Dashboard", href: "/dashboard" },
];

export default function Home({ initialArticles }: { initialArticles: Article[] | null }) {
  const [articles, setArticles] = useState<Article[]>(initialArticles ?? []);
  const [state, setState] = useState<"loading" | "ready" | "error">(
    initialArticles === null ? "loading" : "ready",
  );
  const [message, setMessage] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      setArticles(await api.articles());
      setState("ready");
    } catch (cause) {
      const failure = cause as ApiError;
      setMessage(failure.message ?? "Gagal memuat artikel");
      setState("error");
    }
  }, []);

  useEffect(() => {
    if (initialArticles === null) void Promise.resolve().then(load);
  }, [initialArticles, load]);

  const counts = {
    total: articles.length,
    kajian: articles.filter((item) => item.kategori === "Kajian Rutin").length,
    kegiatan: articles.filter((item) => item.kategori === "Berita Kegiatan").length,
  };

  return (
    <div className="min-h-screen bg-surface">
      <Navbar
        items={navItems}
        brand={
          <span className="flex items-center gap-2">
            <Logo className="h-9" />
            <span className="hidden font-display text-sm font-bold text-ink sm:inline">
              LDK Al-Fath
            </span>
          </span>
        }
        action={
          <Link
            href="/login"
            className="inline-flex h-9 items-center justify-center rounded-control bg-brand px-4 text-sm font-semibold text-on-brand no-underline hover:bg-brand-strong hover:text-on-brand hover:no-underline"
          >
            Login
          </Link>
        }
      />

      <header className="bg-gradient-to-br from-brand to-brand-strong text-on-brand">
        <Container className="py-14 md:py-20">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-on-brand/15 px-3 py-1 text-xs font-semibold tracking-widest uppercase">
              UKM Telkom University
            </span>
            <h1 className="mt-4 font-display text-4xl font-bold leading-tight md:text-5xl">
              LDK Al-Fath Telkom University
            </h1>
            <p className="mt-3 text-brand-soft">
              Lembaga Dakwah Kampus — syiar Islam &amp; pembinaan karakter
              mahasiswa Muslim.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                href="#profil"
                className="inline-flex h-11 items-center justify-center rounded-control bg-surface px-5 text-sm font-semibold text-brand no-underline hover:bg-brand-soft hover:text-brand hover:no-underline"
              >
                Kenali Kami
              </Link>
              <Link
                href="#artikel"
                className="inline-flex h-11 items-center justify-center rounded-control border border-on-brand/60 px-5 text-sm font-semibold text-on-brand no-underline hover:bg-on-brand/10 hover:text-on-brand hover:no-underline"
              >
                Lihat Artikel
              </Link>
            </div>
          </div>
        </Container>
      </header>

      <main>
        <Container className="pb-16">
          <section className="-mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-label="Statistik">
            {[
              { label: "Total Artikel", value: counts.total },
              { label: "Kajian Rutin", value: counts.kajian },
              { label: "Berita Kegiatan", value: counts.kegiatan },
              { label: "Anggota Aktif", value: 120 },
            ].map((item) => (
              <Card key={item.label} className="border-l-4 border-l-brand p-5">
                <Text size="sm" tone="muted">{item.label}</Text>
                <p className="font-display text-3xl font-bold text-ink">{item.value}</p>
              </Card>
            ))}
          </section>

          <section
            id="profil"
            className="mt-10 grid grid-cols-1 gap-6 rounded-card bg-surface p-6 shadow-card md:p-8 lg:grid-cols-3"
          >
            <div className="lg:col-span-2">
              <Eyebrow>Tentang Kami</Eyebrow>
              <Heading level={2} className="mt-1">
                Profil UKM LDK Al-Fath
              </Heading>
              <Text tone="muted" className="mt-3">
                LDK Al-Fath adalah Unit Kegiatan Mahasiswa yang bergerak dalam
                bidang syiar Islam dan pengembangan karakter mahasiswa Muslim di
                Telkom University.
              </Text>
            </div>
            <Card className="bg-brand-soft p-5">
              <Text size="sm" className="font-semibold">Sekretariat</Text>
              <Text size="sm" tone="muted" className="mt-1">
                Masjid Syamsul &apos;Ulum
                <br />
                Telkom University, Bandung
              </Text>
            </Card>
          </section>

          <section id="artikel" className="mt-12">
            <Eyebrow>Kabar Terkini</Eyebrow>
            <Heading level={2} className="mt-1">
              Daftar Artikel &amp; Berita Kegiatan
            </Heading>
            <Text tone="muted" className="mt-1">
              Ikuti kajian, kegiatan, dan syiar kampus terbaru.
            </Text>

            <div className="mt-6">
              {state === "loading" ? (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {[0, 1, 2].map((key) => (
                    <Card key={key} className="flex flex-col gap-3 p-5">
                      <Skeleton className="h-40 w-full" />
                      <Skeleton className="h-4 w-1/3" />
                      <Skeleton className="h-5 w-full" />
                      <Skeleton className="h-4 w-2/3" />
                    </Card>
                  ))}
                </div>
              ) : null}

              {state === "error" ? (
                <Alert
                  tone="danger"
                  title="Artikel tidak dapat dimuat"
                  description={message ?? ""}
                />
              ) : null}

              {state === "ready" && articles.length === 0 ? (
                <EmptyState
                  title="Belum ada artikel"
                  description="Artikel yang diterbitkan akan tampil di sini."
                />
              ) : null}

              {state === "ready" && articles.length > 0 ? (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {articles.map((article) => (
                    <Card key={article.id} className="flex flex-col overflow-hidden">
                      <div className="h-40 bg-brand-soft">
                        {article.gambar ? (
                          <Text size="xs" tone="muted" className="flex h-full items-center justify-center">
                            {article.gambar}
                          </Text>
                        ) : null}
                      </div>
                      <div className="flex flex-1 flex-col p-5">
                        <Badge tone="strong">{article.kategori}</Badge>
                        <h3 className="mt-2 font-display text-lg font-bold text-ink">
                          {article.judul}
                        </h3>
                        <Text size="xs" tone="subtle" className="mt-1">
                          {article.tanggal}
                        </Text>
                        <Text size="sm" tone="muted" className="mt-2 line-clamp-3 flex-1">
                          {article.isi}
                        </Text>
                        <Link
                          href={`/artikel/${article.id}`}
                          className="mt-3 text-sm font-semibold text-brand"
                        >
                          Baca Selengkapnya →
                        </Link>
                      </div>
                    </Card>
                  ))}
                </div>
              ) : null}
            </div>
          </section>
        </Container>
      </main>

      <footer className="bg-[var(--c-footer-bg)] py-10 text-[var(--c-footer-fg)]">
        <Container className="flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
          <Logo variant="putih" className="h-10" />
          <Text size="xs" className="text-[var(--c-footer-fg)] opacity-80">
            © 2026 UKM LDK Al-Fath Telkom University.
          </Text>
        </Container>
      </footer>
    </div>
  );
}
