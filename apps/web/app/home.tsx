"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { api, type Article } from "@/lib/api";
import styles from "./home.module.css";

const sections = [
  { id: "beranda", label: "Beranda" },
  { id: "profil", label: "Profil" },
  { id: "kegiatan", label: "Kegiatan" },
  { id: "artikel", label: "Artikel" },
  { id: "kontak", label: "Kontak" },
];

const photos = [
  { src: "/assets/alfath/hero.webp", alt: "Tiga mahasiswa berbincang di lingkungan kampus" },
  { src: "/assets/alfath/kajian.webp", alt: "Mahasiswa duduk melingkar untuk berdiskusi di bawah pohon" },
  { src: "/assets/alfath/kegiatan.webp", alt: "Pelantikan pengurus Al-Fath di atas panggung" },
];

const instagram = "https://www.instagram.com/alfath_telu/";
const profile = "https://ldkalfath.orgs.telkomuniversity.ac.id/about/";

function Arrow({ direction = 0 }: { direction?: number }) {
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ rotate: `${direction}deg` }}
    >
      <path d="M3 12h17m-7-7 7 7-7 7" />
    </svg>
  );
}

function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <a href="#beranda" className={styles.wordmark} aria-label="Beranda LDK Al-Fath Telkom University">
      <Logo variant={light ? "putih" : "merah"} className={styles.mark} />
      <span>LDK Al-Fath<small>Telkom University</small></span>
    </a>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("beranda");
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const targets = sections.map(({ id }) => document.getElementById(id)!);
    function trackSection() {
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      // An empty article list can put the last two anchors at the same scroll position.
      if (atEnd) {
        const linked = targets.find((node) => `#${node.id}` === window.location.hash);
        setActive(linked && linked.getBoundingClientRect().top >= 70 ? linked.id : "kontak");
      } else {
        const current = targets.filter((node) => node.getBoundingClientRect().top <= 130).at(-1);
        setActive(current?.id ?? "beranda");
      }
    }
    trackSection();
    window.addEventListener("scroll", trackSection, { passive: true });
    window.addEventListener("resize", trackSection);
    window.addEventListener("hashchange", trackSection);
    return () => {
      window.removeEventListener("scroll", trackSection);
      window.removeEventListener("resize", trackSection);
      window.removeEventListener("hashchange", trackSection);
    };
  }, []);

  return (
    <header
      className={styles.header}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className={`${styles.wrap} ${styles.headerRow}`} onClick={(event) => {
        if ((event.target as Element).closest("a")) setOpen(false);
      }}>
        <Wordmark />
        <button
          className={styles.toggle}
          type="button"
          ref={toggle}
          onClick={() => setOpen(!open)}
          aria-controls="navigasi"
          aria-expanded={open}
          aria-label={open ? "Tutup menu" : "Buka menu"}
        >
          <svg aria-hidden="true" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d={open ? "M5 5l14 14M5 19 19 5" : "M2 8h20M2 16h20"} />
          </svg>
        </button>
        <nav id="navigasi" aria-label="Utama" className={styles.nav} data-open={open}>
          {sections.map(({ id, label }) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}>
              {label}
            </a>
          ))}
        </nav>
        <Link className={styles.login} href="/login">Masuk <Arrow direction={-45} /></Link>
      </div>
    </header>
  );
}

function Seal() {
  return (
    <svg className={styles.seal} aria-hidden="true" viewBox="0 0 120 120">
      <defs>
        <path id="ring" d="M60 60m-43 0a43 43 0 1 1 86 0a43 43 0 1 1 -86 0" />
      </defs>
      <circle cx="60" cy="60" r="59" fill="var(--s-surface-subtle)" />
      <circle cx="60" cy="60" r="54.5" stroke="currentColor" strokeWidth=".8" fill="none" />
      <text fill="currentColor" fontSize="9.5" fontWeight="750" letterSpacing="1.55">
        <textPath href="#ring" textLength="270">LDK AL-FATH • TELKOM UNIVERSITY • </textPath>
      </text>
      <g fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinejoin="round">
        {Array.from({ length: 8 }, (_, i) => (
          <path key={i} transform={`rotate(${i * 45} 60 60)`} d="M60 26 71 49 60 54 49 49Z" />
        ))}
      </g>
    </svg>
  );
}

function Gallery() {
  const [index, setIndex] = useState(0);
  const startX = useRef<number | null>(null);

  function move(step: number) {
    setIndex((value) => (value + step + photos.length) % photos.length);
  }

  return (
    <div
      className={styles.gallery}
      role="group"
      aria-label="Galeri Al-Fath"
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") move(-1);
        if (event.key === "ArrowRight") move(1);
      }}
      onTouchStart={({ touches }) => { startX.current = touches[0].clientX; }}
      onTouchEnd={({ changedTouches }) => {
        if (startX.current === null) return;
        const delta = changedTouches[0].clientX - startX.current;
        if (Math.abs(delta) > 50) move(delta < 0 ? 1 : -1);
        startX.current = null;
      }}
    >
      <div className={styles.frame}>
        {photos.map(({ src, alt }, i) => (
          <Image
            key={src}
            src={src}
            alt={alt}
            fill
            preload={i === 0}
            sizes="(max-width: 800px) 90vw, (max-width: 1540px) 46vw, 710px"
            aria-hidden={i !== index}
          />
        ))}
        <div className={styles.controls}>
          <div className={styles.counter} aria-live="polite" aria-atomic="true">
            <span className="sr-only">{photos[index].alt}</span>
            0{index + 1}
            <span className={styles.track} aria-hidden="true">
              <span style={{ width: `${((index + 1) / photos.length) * 100}%` }} />
            </span>
            <span className="sr-only">dari</span>0{photos.length}
          </div>
          <button type="button" aria-label="Foto sebelumnya" onClick={() => move(-1)}>
            <Arrow direction={180} />
          </button>
          <button type="button" aria-label="Foto berikutnya" onClick={() => move(1)}>
            <Arrow />
          </button>
        </div>
      </div>
      <Seal />
    </div>
  );
}

function Hero() {
  return (
    <section id="beranda" className={`${styles.wrap} ${styles.hero}`} aria-labelledby="title">
      <div className={styles.intro}>
        <p className={styles.eyebrow}>Lembaga Dakwah Kampus</p>
        <h1 id="title">Bertumbuh<br />bersama<br /><em>Al-Fath.</em></h1>
        <p className={styles.lead}>
          Ruang bagi mahasiswa Muslim Telkom University untuk belajar Islam, menjalin ukhuwah, dan mengabdi kepada masyarakat.
        </p>
        <div className={styles.actions}>
          <a href="#kegiatan" className={styles.primary}>Jelajahi Kegiatan <Arrow /></a>
          <a href="#profil" className={styles.underlined}>Kenali Kami <Arrow direction={90} /></a>
        </div>
      </div>
      <Gallery />
    </section>
  );
}

function Profile() {
  return (
    <section id="profil" className={styles.profile}>
      <div className={`${styles.wrap} ${styles.profileRow}`}>
        <div>
          <p className={styles.eyebrow}>Profil Al-Fath</p>
          <h2>Empat LDK,<br /><em>satu keluarga.</em></h2>
        </div>
        <div className={styles.description}>
          <p>
            Pada 28 November 2013, empat Lembaga Dakwah Kampus di Telkom University bersatu dan membentuk Al-Fath.
          </p>
          <p>
            Kini, kami belajar bersama lewat kajian, melatih kepemimpinan dalam kepanitiaan, dan mengajak teman-teman kampus terlibat dalam kegiatan sosial.
          </p>
          <a href={profile} className={styles.underlined}>Baca profil lengkap <Arrow direction={-45} /></a>
        </div>
      </div>
    </section>
  );
}

function Activities() {
  return (
    <section id="kegiatan" className={`${styles.wrap} ${styles.section}`}>
      <p className={styles.eyebrow}>Kegiatan</p>
      <div className={styles.sectionRow}>
        <h2>Di Al-Fath, <em>kita belajar.</em></h2>
        <a href={instagram} className={styles.underlined}>Info kegiatan di Instagram <Arrow direction={-45} /></a>
      </div>
      <div className={styles.activities}>
        <article>
          <Image src={photos[1].src} alt={photos[1].alt} width={900} height={560} sizes="(max-width: 800px) 90vw, 44vw" />
          <h3>Kajian dan diskusi</h3>
          <p>Bagaimana menjaga ibadah di tengah jadwal kuliah? Bawa pertanyaanmu ke ruang diskusi dan pelajari ajaran Islam bersama teman sebaya.</p>
        </article>
        <article>
          <Image src={photos[2].src} alt={photos[2].alt} width={900} height={560} sizes="(max-width: 800px) 90vw, 44vw" />
          <h3>Kaderisasi dan kepemimpinan</h3>
          <p>Belajar memimpin tim dari pengalaman langsung, mulai dari merancang acara hingga berbagi tanggung jawab dalam kepengurusan Al-Fath.</p>
        </article>
      </div>
    </section>
  );
}

const dateFormat = new Intl.DateTimeFormat("id-ID", { dateStyle: "long", timeZone: "UTC" });

function ArticleLink({ article }: { article: Article }) {
  const date = Date.parse(article.tanggal);
  return (
    <article>
      <Link href={`/artikel/${article.id}`} className={styles.article}>
        <div className={styles.meta}>
          <strong>{article.kategori}</strong>
          <span>{Number.isNaN(date) ? article.tanggal : dateFormat.format(date)}</span>
        </div>
        <div>
          <h3>{article.judul}</h3>
          <p>{article.isi}</p>
        </div>
        <Arrow direction={-45} />
      </Link>
    </article>
  );
}

function Articles({ initialArticles }: { initialArticles: Article[] | null }) {
  const [articles, setArticles] = useState(initialArticles);
  const [failed, setFailed] = useState(false);
  const load = useCallback(async () => {
    setFailed(false);
    try {
      const items = await api.articles();
      if (!Array.isArray(items)) throw new Error();
      setArticles(items);
    } catch {
      setFailed(true);
    }
  }, []);

  useEffect(() => {
    if (initialArticles === null) void Promise.resolve().then(load);
  }, [initialArticles, load]);

  return (
    <section id="artikel" className={`${styles.wrap} ${styles.section}`}>
      <p className={styles.eyebrow}>Artikel</p>
      <h2>Kabar <em>Al-Fath.</em></h2>
      <div className={styles.feed} aria-live="polite">
        {failed ? (
          <div className={styles.notice}>
            <p>Artikel belum bisa dimuat.</p>
            <button type="button" onClick={load} className={styles.underlined}>Coba lagi <Arrow /></button>
          </div>
        ) : articles === null ? (
          <p className={styles.notice}>Memuat artikel…</p>
        ) : articles.length === 0 ? (
          <div className={styles.notice}>
            <p>Belum ada artikel yang diterbitkan.</p>
            <a className={styles.underlined} href="https://ldkalfath.orgs.telkomuniversity.ac.id/posts/">
              Baca arsip Al-Fath <Arrow direction={-45} />
            </a>
          </div>
        ) : articles.map((article) => <ArticleLink key={article.id} article={article} />)}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="kontak" className={styles.footer}>
      <div className={styles.wrap}>
        <div className={styles.contact}>
          <div>
            <p className={styles.eyebrow}>Kontak</p>
            <h2>Mari terhubung.</h2>
            <a className={styles.underlined} href="mailto:media.alfathtelu@gmail.com">media.alfathtelu@gmail.com <Arrow direction={-45} /></a>
          </div>
          <address>
            <strong>Sekretariat</strong>
            Masjid Syamsul ’Ulum<br />Telkom University, Bandung
          </address>
          <nav aria-label="Media sosial">
            <a href={instagram}>Instagram <Arrow direction={-45} /></a>
            <a href="https://www.youtube.com/channel/UC1r0gHj8g9pdEvcQRJO6ZKQ">YouTube <Arrow direction={-45} /></a>
          </nav>
        </div>
        <div className={styles.colophon}>
          <Wordmark light />
          <span>© {new Date().getFullYear()} LDK Al-Fath Telkom University</span>
          <Link href="/dashboard">Dashboard <Arrow direction={-45} /></Link>
        </div>
      </div>
    </footer>
  );
}

export default function Home({ initialArticles }: { initialArticles: Article[] | null }) {
  return (
    <div className={styles.home}>
      <a href="#utama" className={styles.skip}>Lewati ke konten utama</a>
      <Header />
      <main id="utama">
        <Hero />
        <Profile />
        <Activities />
        <Articles initialArticles={initialArticles} />
      </main>
      <Footer />
    </div>
  );
}
