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
}

export default function MediaSlot({
  src,
  alt,
  label,
  aspectClassName,
  priority,
  className,
  kenBurns,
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
          className={cn("object-cover", kenBurns && "animate-ken-burns")}
          priority={priority}
        />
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
