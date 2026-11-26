import { Package, ClipboardCheck, Smartphone, type LucideIcon } from "lucide-react";

interface Badge {
  icon: LucideIcon;
  className: string;
  delay: string;
}

const BADGES: Badge[] = [
  { icon: Package, className: "right-2 top-4 sm:right-4 sm:top-8", delay: "0s" },
  { icon: ClipboardCheck, className: "left-0 top-1/2 -translate-y-1/2 sm:left-2", delay: "0.6s" },
  { icon: Smartphone, className: "bottom-6 right-6 sm:bottom-10 sm:right-10", delay: "1.2s" },
];

export default function HeroIconBadges() {
  return (
    <div className="pointer-events-none absolute inset-0 z-20" aria-hidden="true">
      {BADGES.map(({ icon: Icon, className, delay }, index) => (
        <div
          key={index}
          className={`animate-icon-float absolute flex h-11 w-11 items-center justify-center rounded-full border-2 border-white bg-carmin shadow-lg sm:h-14 sm:w-14 ${className}`}
          style={{ animationDelay: delay }}
        >
          <Icon className="h-5 w-5 text-white sm:h-6 sm:w-6" />
        </div>
      ))}
    </div>
  );
}
