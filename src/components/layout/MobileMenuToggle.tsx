"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import DownloadButtons from "@/components/brand/DownloadButtons";

const NAV_LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/devenir-partenaire", label: "Devenir partenaire" },
];

export default function MobileMenuToggle() {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="flex h-10 w-10 items-center justify-center rounded-lg text-white"
      >
        {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </button>

      {open && (
        <div className="absolute inset-x-0 top-full flex flex-col gap-1 border-t border-white/10 bg-navy px-6 py-4">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2 text-white transition hover:bg-white/10"
            >
              {link.label}
            </Link>
          ))}
          <DownloadButtons className="mt-2" />
        </div>
      )}
    </div>
  );
}
