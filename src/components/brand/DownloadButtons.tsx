import { FaApple, FaGooglePlay } from "react-icons/fa";
import { cn } from "@/lib/cn";

interface DownloadButtonsProps {
  className?: string;
  /** "white": white pill, for dark backgrounds (default). "carmin": solid carmin pill, for light backgrounds. */
  variant?: "white" | "carmin";
}

export default function DownloadButtons({ className, variant = "white" }: DownloadButtonsProps) {
  const pillClassName =
    variant === "carmin"
      ? "flex items-center gap-2 rounded-xl bg-carmin px-4 py-2 text-white shadow-sm transition hover:bg-carmin/90"
      : "flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-navy shadow-sm transition hover:bg-white/90";
  const iconClassName = variant === "carmin" ? "shrink-0 text-white" : "shrink-0 text-carmin";

  return (
    <div className={cn("flex flex-wrap items-center gap-3", className)}>
      <a
        href="#"
        rel="noopener noreferrer"
        aria-label="Télécharger Deliva sur l'App Store"
        className={pillClassName}
      >
        <FaApple className={cn("h-6 w-6", iconClassName)} aria-hidden="true" />
        <span className="flex flex-col leading-tight text-left">
          <span className="text-[0.65rem]">Télécharger sur l&apos;</span>
          <span className="text-sm font-semibold">App Store</span>
        </span>
      </a>
      <a
        href="#"
        rel="noopener noreferrer"
        aria-label="Télécharger Deliva sur Google Play"
        className={pillClassName}
      >
        <FaGooglePlay className={cn("h-5 w-5", iconClassName)} aria-hidden="true" />
        <span className="flex flex-col leading-tight text-left">
          <span className="text-[0.65rem]">Disponible sur</span>
          <span className="text-sm font-semibold">Google Play</span>
        </span>
      </a>
    </div>
  );
}
