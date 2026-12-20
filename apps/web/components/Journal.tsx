import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Logo } from "@/components/brand/Logo";

export function Masthead({ children }: { children?: ReactNode }) {
  return (
    <header className="journal-head">
      <div>
        <Link href="/" aria-label="Beranda Al-Fath" className="journal-logo">
          <Logo className="h-10" />
          <span>
            LDK Al-Fath<small>Telkom University</small>
          </span>
        </Link>
        <div className="flex items-center gap-4">
          {children ?? <Link href="/#artikel">Semua artikel ↗</Link>}
        </div>
      </div>
    </header>
  );
}

export function AccessPage({ register, children }: { register?: boolean; children: ReactNode }) {
  return (
    <main className="access-page">
      <div className="access-panel">
        <Masthead>
          <Link href="/">← Beranda</Link>
        </Masthead>
        <div className="access-inner">
          <p className="journal-label">Redaksi Al-Fath</p>
          <h1>
            {register ? "Buat akun" : "Selamat datang"}
            <em>.</em>
          </h1>
          <p className="access-note">
            {register
              ? "Daftar untuk mulai menulis di Al-Fath."
              : "Masuk untuk mengelola artikel dan kabar kegiatan."}
          </p>
          {children}
        </div>
      </div>
      <aside className="access-photo">
        <Image
          src={register ? "/assets/alfath/hero.webp" : "/assets/alfath/kajian.webp"}
          alt=""
          fill
          sizes="(min-width: 900px) 50vw, 1px"
          priority
        />
        <div>
          <p>LDK Al-Fath &nbsp; / &nbsp; Telkom University</p>
          <h2>
            Cerita dari <em>kampus.</em>
          </h2>
        </div>
      </aside>
    </main>
  );
}
