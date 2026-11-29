import type { Metadata } from "next";
import { Amiri, Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const display = Fraunces({
  variable: "--p-font-display",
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
  title: "LDK Al-Fath Telkom University — Design System",
  description: "Pondasi design system LDK Al-Fath Telkom University.",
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
