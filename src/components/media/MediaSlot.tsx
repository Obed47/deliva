import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { ImageIcon } from "lucide-react";
import { cn } from "@/lib/cn";

interface MediaSlotProps {
  src: string;
  alt: string;
  label: string;
  aspectClassName: string;
  priority?: boolean;
  className?: string;
  kenBurns?: boolean;
  /** "cover" (default): fills the box, cropping as needed. "contain": fits the whole image inside, for transparent cutouts meant to sit over other elements. */
  fit?: "cover" | "contain";
}

export default function MediaSlot({
  src,
  alt,
  label,
  aspectClassName,
  priority,
  className,
  kenBurns,
  fit = "cover",
}: MediaSlotProps) {
  const exists = fs.existsSync(path.join(process.cwd(), "public", src));

  if (exists) {
    return (
      <div className={cn("relative overflow-hidden", aspectClassName, className)}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes="100vw"
          className={cn(
            fit === "contain" ? "object-contain" : "object-cover",
            kenBurns && "animate-ken-burns",
          )}
          priority={priority}
        />
      </div>
    );
  }

  if (fit === "contain") {
    return (
      <div className={cn("relative flex items-center justify-center", aspectClassName, className)}>
        <div className="flex flex-col items-center gap-2 rounded-2xl border-2 border-dashed border-navy/20 bg-white/70 px-6 py-8 text-center">
          <ImageIcon className="h-8 w-8 text-navy/40" aria-hidden="true" />
          <span className="text-xs text-navy/50">{label}</span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative flex flex-col items-center justify-center gap-3 overflow-hidden bg-gradient-to-br from-navy to-carmin px-6 text-center",
        aspectClassName,
        className,
      )}
    >
      <ImageIcon className="h-8 w-8 text-offwhite/70" aria-hidden="true" />
      <span className="text-xs text-offwhite/70">{label}</span>
    </div>
  );
}
