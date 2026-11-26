import { MapPin, Package } from "lucide-react";
import Logo from "@/components/brand/Logo";

export default function PhoneMockup() {
  return (
    <div className="mx-auto w-full max-w-[280px]">
      <div className="rounded-[2.5rem] border-[10px] border-navy bg-navy shadow-2xl">
        <div className="relative overflow-hidden rounded-[1.75rem] bg-white">
          {/* Notch */}
          <div className="absolute left-1/2 top-0 z-10 h-5 w-28 -translate-x-1/2 rounded-b-xl bg-navy" />

          {/* Status bar */}
          <div className="flex items-center justify-between bg-carmin px-5 pb-3 pt-6">
            <Logo variant="white" className="scale-90" />
            <span className="text-xs font-semibold text-white">9:41</span>
          </div>

          {/* "Map" area */}
          <div className="relative h-56 bg-gradient-to-br from-offwhite to-navy/10">
            <MapPin className="absolute left-10 top-10 h-5 w-5 text-carmin" aria-hidden="true" />
            <MapPin className="absolute right-12 top-20 h-5 w-5 text-navy/60" aria-hidden="true" />
            <MapPin className="absolute bottom-16 left-16 h-6 w-6 text-carmin" aria-hidden="true" />
            <svg
              className="absolute inset-0 h-full w-full"
              viewBox="0 0 280 224"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M40 160 C 90 100, 150 140, 210 70"
                stroke="#AD122A"
                strokeWidth="3"
                strokeDasharray="2 10"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* Tracking card */}
          <div className="space-y-3 rounded-t-2xl bg-white p-5 pb-8">
            <div className="flex items-center gap-2">
              <Package className="h-5 w-5 text-carmin" aria-hidden="true" />
              <p className="text-sm font-bold text-navy">Colis en route</p>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-navy/10">
              <div className="h-full w-2/3 rounded-full bg-carmin" />
            </div>
            <p className="text-xs text-navy/60">Arrivée estimée dans 12 min</p>
          </div>
        </div>
      </div>
    </div>
  );
}
