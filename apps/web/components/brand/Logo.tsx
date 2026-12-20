import Image from "next/image";
import { cn } from "@/lib/cn";

type LogoProps = {
  variant?: "merah" | "putih";
  withTagline?: boolean;
  className?: string;
};

const sources = {
  merah: {
    plain: "/assets/logo-alfath-merah.png",
    tagline: "/assets/logo-alfath-merah-tagline.png",
  },
  putih: {
    plain: "/assets/logo-alfath-putih.png",
    tagline: "/assets/logo-alfath-putih-tagline.png",
  },
};

export function Logo({
  variant = "merah",
  withTagline = false,
  className,
}: LogoProps) {
  const src = withTagline ? sources[variant].tagline : sources[variant].plain;
  const width = withTagline ? 200 : variant === "merah" ? 140 : 132;
  const height = withTagline ? 212 : variant === "merah" ? 98 : 140;

  return (
    <Image
      src={src}
      alt="Logo LDK Al-Fath Telkom University"
      width={width}
      height={height}
      preload
      className={cn("h-auto w-auto object-contain", className)}
    />
  );
}
