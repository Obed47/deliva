import fs from "node:fs";
import path from "node:path";
import Image from "next/image";

interface LogoProps {
  variant?: "color" | "white";
  className?: string;
}

export default function Logo({ variant = "color", className = "" }: LogoProps) {
  const fileName = variant === "white" ? "logo-white.svg" : "logo.svg";
  const exists = fs.existsSync(path.join(process.cwd(), "public/brand", fileName));

  if (exists) {
    return (
      <Image
        src={`/brand/${fileName}`}
        alt="Deliva Express"
        width={166}
        height={77}
        className={`h-8 w-auto ${className}`}
        priority
      />
    );
  }

  const textColor = variant === "white" ? "text-white" : "text-navy";

  return (
    <span className={`inline-flex flex-col leading-none ${textColor} ${className}`}>
      <span className="text-xl font-extrabold tracking-tight">Deliva</span>
      <span className="text-[0.6rem] font-medium tracking-[0.2em] uppercase">
        Express
      </span>
    </span>
  );
}
