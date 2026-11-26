import { FaApple, FaGooglePlay } from "react-icons/fa";

interface DownloadButtonsProps {
  className?: string;
}

export default function DownloadButtons({ className = "" }: DownloadButtonsProps) {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      <a
        href="#"
        rel="noopener noreferrer"
        aria-label="Télécharger Deliva sur l'App Store"
        className="flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-navy shadow-sm transition hover:bg-white/90"
      >
        <FaApple className="h-6 w-6 shrink-0 text-carmin" aria-hidden="true" />
        <span className="flex flex-col leading-tight text-left">
          <span className="text-[0.65rem]">Télécharger sur l&apos;</span>
          <span className="text-sm font-semibold">App Store</span>
        </span>
      </a>
      <a
        href="#"
        rel="noopener noreferrer"
        aria-label="Télécharger Deliva sur Google Play"
        className="flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-navy shadow-sm transition hover:bg-white/90"
      >
        <FaGooglePlay className="h-5 w-5 shrink-0 text-carmin" aria-hidden="true" />
        <span className="flex flex-col leading-tight text-left">
          <span className="text-[0.65rem]">Disponible sur</span>
          <span className="text-sm font-semibold">Google Play</span>
        </span>
      </a>
    </div>
  );
}
