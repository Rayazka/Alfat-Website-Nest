import type { Metadata } from "next";
import { Amiri, Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const display = Fraunces({
  variable: "--p-font-display",
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

const sans = Plus_Jakarta_Sans({
  variable: "--p-font-sans",
  subsets: ["latin"],
  display: "swap",
});

const arabic = Amiri({
  variable: "--p-font-arabic",
  subsets: ["arabic"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: "LDK Al-Fath | Telkom University",
  description: "Kenali LDK Al-Fath Telkom University, kegiatan mahasiswa Muslim, kajian, dan tulisan dari kampus.",
  icons: { icon: "/assets/logo-alfath-merah.png" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="id"
      className={`${display.variable} ${sans.variable} ${arabic.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
