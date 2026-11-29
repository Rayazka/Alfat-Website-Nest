"use client";

import { useSyncExternalStore, useState, type ReactNode } from "react";
import { Logo } from "@/components/brand/Logo";
import { Button, IconButton } from "@/components/ui/button";
import { Avatar, Badge, Card, Divider } from "@/components/ui/display";
import {
  Alert,
  EmptyState,
  Skeleton,
  Spinner,
  Toast,
} from "@/components/ui/feedback";
import {
  Checkbox,
  Field,
  FieldError,
  FieldHint,
  FileInput,
  Input,
  Label,
  Select,
  Textarea,
} from "@/components/ui/form";
import { Container, Section } from "@/components/ui/layout";
import { Navbar, Sidebar, Topbar, type NavItem } from "@/components/ui/navigation";
import { Pagination, Table } from "@/components/ui/table";
import { Eyebrow, Heading, Link, Text } from "@/components/ui/typography";
import { tokenGroups, type TokenGroup } from "@/lib/tokens";

const navItems: NavItem[] = [
  { label: "Beranda", href: "#token", active: true },
  { label: "Artikel", href: "#komponen" },
  { label: "Al-Qur'an", href: "#tipografi" },
  { label: "Dashboard", href: "#state" },
];

const adminItems: NavItem[] = [
  { label: "Dashboard", href: "#state", active: true },
  { label: "Data Artikel", href: "#komponen" },
  { label: "Tambah Artikel", href: "#form" },
];

const emptyValues: Record<string, string> = {};
let cachedValues: Record<string, string> | null = null;

function readTokenValues(): Record<string, string> {
  if (typeof document === "undefined") return emptyValues;
  if (cachedValues) return cachedValues;

  const styles = getComputedStyle(document.documentElement);
  const next: Record<string, string> = {};
  for (const group of tokenGroups) {
    if (group.kind === "utility") continue;
    for (const name of group.tokens) {
      next[name] = styles.getPropertyValue(name).trim() || "(kosong)";
    }
  }
  cachedValues = next;
  return next;
}

function subscribeTokenValues() {
  return () => {};
}

function getServerTokenValues() {
  return emptyValues;
}

function Specimen({
  label,
  children,
  className,
}: {
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Card className={`flex min-w-0 flex-col gap-4 p-5 ${className ?? ""}`}>
      <Eyebrow>{label}</Eyebrow>
      {children}
    </Card>
  );
}

function TokenGroupCard({
  group,
  values,
}: {
  group: TokenGroup;
  values: Record<string, string>;
}) {
  return (
    <Card className="min-w-0 p-5">
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <Eyebrow>{group.layer}</Eyebrow>
          <h3 className="font-display text-xl font-bold text-ink">
            {group.title}
          </h3>
        </div>
        <span className="text-xs text-muted">
          {group.tokens.length} token
        </span>
      </div>
      <Text size="sm" tone="muted" className="mb-4">
        {group.description}
      </Text>

      {group.kind === "utility" ? (
        <div className="flex flex-wrap gap-2">
          {group.tokens.map((name) => (
            <code
              key={name}
              className="rounded-control bg-surface-subtle px-2 py-1 text-xs font-semibold text-brand-strong"
            >
              {name}
            </code>
          ))}
        </div>
      ) : (
        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-3">
          {group.tokens.map((name) => {
            const value = values[name] ?? "…";
            return (
              <li
                key={name}
                className="flex min-w-0 items-center gap-3 rounded-control border border-line bg-surface-subtle px-3 py-2"
              >
                {group.kind === "color" ? (
                  <span
                    aria-hidden="true"
                    className="h-8 w-8 shrink-0 rounded-control border border-line"
                    style={{ backgroundColor: `var(${name})` }}
                  />
                ) : null}
                {group.kind === "size" && group.id === "p-space" ? (
                  <span
                    aria-hidden="true"
                    className="h-2 shrink-0 rounded-full bg-brand"
                    style={{ width: `var(${name})` }}
                  />
                ) : null}
                {group.kind === "size" && group.id === "p-radius" ? (
                  <span
                    aria-hidden="true"
                    className="h-8 w-8 shrink-0 border border-brand bg-brand-soft"
                    style={{ borderRadius: `var(${name})` }}
                  />
                ) : null}
                <div className="min-w-0 flex-1">
                  <code className="block truncate text-xs font-semibold text-ink">
                    {name}
                  </code>
                  <code className="block truncate text-[11px] text-muted">
                    {value}
                  </code>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </Card>
  );
}

export default function DesignSystemPage() {
  const values = useSyncExternalStore(
    subscribeTokenValues,
    readTokenValues,
    getServerTokenValues,
  );
  const [page, setPage] = useState(2);
  const [open, setOpen] = useState(false);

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
        action={<Button size="sm">Masuk</Button>}
      />

      <Container className="pb-20">
        <header className="flex flex-col gap-6 py-12 md:flex-row md:items-center md:gap-10">
          <Logo withTagline className="h-40" />
          <div className="flex-1">
            <Eyebrow>Design System · Revisi 1</Eyebrow>
            <Heading level={1} className="mt-2">
              LDK Al-Fath Telkom University
            </Heading>
            <Text tone="muted" className="mt-3 max-w-2xl">
              Pondasi visual tiga lapis: primitive → semantic → component.
              Identitas marun disatukan dari dua generasi palet lama, tipografi
              diperbaiki, dan seluruh komponen memakai token yang sama untuk
              landing page maupun dashboard.
            </Text>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="#token">Lihat token</Link>
              <Link href="#komponen">Lihat komponen</Link>
            </div>
          </div>
        </header>

        <Section id="token" className="border-t border-line">
          <Eyebrow>01 · Token</Eyebrow>
          <Heading level={2} className="mt-1">
            Satu sumber kebenaran
          </Heading>
          <Text tone="muted" className="mt-2 max-w-2xl">
            Nilai di bawah dibaca langsung dari CSS computed style, bukan
            diduplikasi. Swatch memakai <code>var(--token)</code> sehingga yang
            tampil benar-benar nilai yang dipakai komponen.
          </Text>
          <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2">
            {tokenGroups.map((group) => (
              <TokenGroupCard key={group.id} group={group} values={values} />
            ))}
          </div>
        </Section>

        <Section id="tipografi" className="border-t border-line">
          <Eyebrow>02 · Tipografi</Eyebrow>
          <Heading level={2} className="mt-1">
            Fraunces · Plus Jakarta Sans · Amiri
          </Heading>
          <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-3">
            <Specimen label="Display / Fraunces">
              <p className="font-display text-4xl font-bold leading-tight text-ink">
                Bersama tumbuh, bersama berjaya.
              </p>
              <p className="text-xs text-muted">
                Display variable serif, tracking -0.02em, line-height 1.15.
              </p>
            </Specimen>
            <Specimen label="Body / Plus Jakarta Sans">
              <div className="flex flex-col gap-1 font-sans">
                <p className="text-2xl font-bold text-ink">24 / heading</p>
                <p className="text-base text-ink">16 / body utama</p>
                <p className="text-sm text-muted">14 / teks sekunder</p>
                <p className="text-xs text-subtle">12 / metadata &amp; eyebrow</p>
              </div>
            </Specimen>
            <Specimen label="Arab / Amiri">
              <p dir="rtl" lang="ar" className="font-arabic text-4xl text-brand">
                الفتح
              </p>
              <p className="text-xs text-muted">
                Naskh untuk aksen kaligrafi dan nama surah.
              </p>
            </Specimen>
          </div>
        </Section>

        <Section id="komponen" className="border-t border-line">
          <Eyebrow>03 · Komponen</Eyebrow>
          <Heading level={2} className="mt-1">
            Primitif &amp; state
          </Heading>

          <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2">
            <Specimen label="Button · variant">
              <div className="flex flex-wrap gap-2">
                <Button variant="primary">Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="danger">Danger</Button>
              </div>
            </Specimen>

            <Specimen label="Button · size &amp; state">
              <div className="flex flex-wrap items-center gap-2">
                <Button size="sm">Small</Button>
                <Button size="md">Medium</Button>
                <Button size="lg">Large</Button>
                <Button disabled>Disabled</Button>
                <Button loading>Loading</Button>
              </div>
            </Specimen>

            <Specimen label="IconButton">
              <div className="flex flex-wrap items-center gap-2">
                <IconButton label="Tambah artikel" variant="primary">
                  +
                </IconButton>
                <IconButton label="Cari artikel" variant="secondary">
                  ?
                </IconButton>
                <IconButton label="Buka notifikasi" variant="ghost">
                  i
                </IconButton>
                <Avatar initials="AF" label="Avatar pengadmin" />
                <Divider className="my-2" />
                <div className="flex flex-wrap gap-2">
                  <Badge tone="soft">Kajian Rutin</Badge>
                  <Badge tone="strong">Berita Kegiatan</Badge>
                  <Badge tone="neutral">Opini &amp; Edukasi</Badge>
                </div>
              </div>
            </Specimen>

            <Specimen label="Card &amp; Badge">
              <Card className="border-l-4 border-l-brand p-4">
                <Eyebrow>Total Artikel</Eyebrow>
                <p className="font-display text-3xl font-bold text-ink">24</p>
                <Text size="xs" tone="muted">
                  Termasuk terbit dan draft
                </Text>
              </Card>
              <div className="flex flex-wrap gap-2">
                <Badge tone="success">Terbit</Badge>
                <Badge tone="warning">Draft</Badge>
                <Badge tone="danger">Perlu revisi</Badge>
              </div>
            </Specimen>
          </div>

          <div id="form" className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-2">
            <Specimen label="Form · normal &amp; hint">
              <div className="flex flex-col gap-4">
                <Input
                  id="ds-judul"
                  label="Judul Artikel"
                  placeholder="Contoh: Kajian Rutin Pekanan"
                  hint="Minimal 8 karakter, tanpa spasi berulang."
                />
                <Select id="ds-kategori" label="Kategori" defaultValue="">
                  <option value="">-- Pilih Kategori --</option>
                  <option value="kajian">Kajian Rutin</option>
                  <option value="kegiatan">Berita Kegiatan</option>
                  <option value="opini">Opini &amp; Edukasi</option>
                </Select>
                <Textarea
                  id="ds-isi"
                  label="Isi Artikel"
                  rows={3}
                  placeholder="Tulis isi artikel di sini..."
                />
                <Checkbox
                  id="ds-publish"
                  label="Publikasikan sekarang"
                  hint="Artikel akan tampil di beranda publik."
                />
                <FileInput
                  id="ds-gambar"
                  label="Gambar Sampul"
                  hint="PNG atau JPG, maksimal 2 MB."
                />
              </div>
            </Specimen>

            <Specimen label="Form · error, disabled &amp; komposisi manual">
              <div className="flex flex-col gap-4">
                <Input
                  id="ds-email"
                  label="Email"
                  defaultValue="bukan-email"
                  error="Format email tidak valid."
                  hint="Gunakan email kampus."
                />
                <Input
                  id="ds-disabled"
                  label="Slug (otomatis)"
                  value="kajian-rutin-pekanan"
                  disabled
                  readOnly
                />
                <Field id="ds-manual" label="Field komposisi manual" required>
                  <input
                    id="ds-manual"
                    aria-describedby="ds-manual-hint"
                    className="w-full rounded-control border border-line bg-surface px-3 py-2.5 text-sm text-ink"
                    placeholder="Pakai Field + Hint + Error terpisah"
                  />
                  <FieldHint id="ds-manual-hint">
                    Contoh menyusun field sendiri.
                  </FieldHint>
                  <FieldError id="ds-manual-error">
                    Pesan error siap dipakai saat validasi gagal.
                  </FieldError>
                </Field>
                <Label htmlFor="ds-manual">Label berdiri sendiri</Label>
              </div>
            </Specimen>
          </div>
        </Section>

        <Section id="state" className="border-t border-line">
          <Eyebrow>04 · State</Eyebrow>
          <Heading level={2} className="mt-1">
            Loading, empty, error, success
          </Heading>
          <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2">
            <Specimen label="Loading">
              <div className="flex items-center gap-3">
                <Spinner className="h-6 w-6 text-brand" />
                <span className="text-sm text-muted">Memuat katalog…</span>
              </div>
              <div className="flex flex-col gap-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-4/5" />
                <Skeleton className="h-4 w-2/3" />
              </div>
              <Button size="sm" loading>
                Menyimpan
              </Button>
            </Specimen>

            <Specimen label="Empty">
              <EmptyState
                title="Belum ada artikel"
                description="Tambahkan artikel pertama untuk mulai mengisi beranda."
                action={<Button size="sm">Tambah Artikel</Button>}
              />
            </Specimen>

            <Specimen label="Error">
              <Alert
                tone="danger"
                title="Gagal memuat data"
                description="Koneksi terputus. Periksa jaringan lalu coba lagi."
              />
              <div className="flex gap-2">
                <Button size="sm" variant="secondary" onClick={() => setOpen(true)}>
                  Coba Lagi
                </Button>
                {open ? (
                  <Toast
                    tone="info"
                    title="Mencoba ulang"
                    description="Permintaan dikirim ulang."
                  />
                ) : null}
              </div>
            </Specimen>

            <Specimen label="Success">
              <Alert
                tone="success"
                title="Artikel tersimpan"
                description="Perubahan sudah tercatat."
              />
              <Toast
                tone="success"
                title="Berhasil"
                description="Notifikasi sukses ditampilkan sebentar."
              />
            </Specimen>
          </div>
        </Section>

        <Section id="navigasi" className="border-t border-line">
          <Eyebrow>05 · Navigasi &amp; Data</Eyebrow>
          <Heading level={2} className="mt-1">
            Publik, admin, dan tabel
          </Heading>
          <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2">
            <Specimen label="Sidebar &amp; Topbar">
              <div className="overflow-hidden rounded-card border border-line">
                <Topbar title="Dashboard Admin" trailing={<Avatar initials="AF" />} />
                <div className="flex">
                  <Sidebar items={adminItems} className="hidden sm:block" />
                  <div className="flex-1 p-4">
                    <Text size="sm" tone="muted">
                      Konten dashboard memakai token yang sama dengan beranda.
                    </Text>
                  </div>
                </div>
              </div>
            </Specimen>

            <Specimen label="Table &amp; Pagination">
              <Table caption="Daftar artikel contoh">
                <thead className="bg-[var(--c-table-header-bg)]">
                  <tr>
                    <th scope="col" className="px-4 py-3 text-xs font-bold text-ink">
                      Judul
                    </th>
                    <th scope="col" className="px-4 py-3 text-xs font-bold text-ink">
                      Kategori
                    </th>
                    <th scope="col" className="px-4 py-3 text-xs font-bold text-ink">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Kajian Rutin Pekanan", "Kajian Rutin", "Terbit"],
                    ["Syiar Kampus", "Berita Kegiatan", "Draft"],
                    ["Kepemimpinan Islam", "Opini & Edukasi", "Terbit"],
                  ].map(([judul, kategori, status]) => (
                    <tr
                      key={judul}
                      className="border-t border-[var(--c-table-row-border)] hover:bg-[var(--c-table-row-hover-bg)]"
                    >
                      <td className="px-4 py-3 text-sm text-ink">{judul}</td>
                      <td className="px-4 py-3 text-sm text-muted">{kategori}</td>
                      <td className="px-4 py-3">
                        <Badge tone={status === "Terbit" ? "success" : "warning"}>
                          {status}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
              <Pagination page={page} totalPages={5} onPageChange={setPage} />
            </Specimen>
          </div>
        </Section>
      </Container>

      <footer className="bg-[var(--c-footer-bg)] py-10 text-[var(--c-footer-fg)]">
        <Container className="flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
          <Logo variant="putih" className="h-10" />
          <Text size="xs" className="text-[var(--c-footer-fg)] opacity-80">
            © 2026 UKM LDK Al-Fath Telkom University. Design System v1.
          </Text>
        </Container>
      </footer>
    </div>
  );
}
