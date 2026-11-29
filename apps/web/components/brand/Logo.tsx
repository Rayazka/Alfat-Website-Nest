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
  const width = withTagline ? 200 : 44;
  const height = withTagline ? 242 : 44;

  return (
    <Image
      src={src}
      alt="Logo LDK Al-Fath Telkom University"
      width={width}
      height={height}
      priority
      className={cn("h-auto w-auto object-contain", className)}
    />
  );
}
