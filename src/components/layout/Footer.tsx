import Link from "next/link";
import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";
import Logo from "@/components/brand/Logo";
import DownloadButtons from "@/components/brand/DownloadButtons";
import Container from "@/components/layout/Container";

const NAV_LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/devenir-partenaire", label: "Devenir partenaire" },
];

const SOCIAL_LINKS = [
  { href: "#", label: "Deliva sur Facebook", Icon: FaFacebook },
  { href: "#", label: "Deliva sur Instagram", Icon: FaInstagram },
  { href: "#", label: "Deliva sur LinkedIn", Icon: FaLinkedin },
];

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <Container className="flex flex-col gap-8 py-12">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <Link href="/" aria-label="Deliva Express — accueil">
            <Logo variant="white" />
          </Link>

          <nav className="flex flex-wrap gap-6">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-white/90 transition hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <DownloadButtons />
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 md:flex-row md:items-center">
          <p className="text-sm text-white/70">
            © 2026 Deliva Express. Tous droits réservés.
          </p>
          <div className="flex gap-4">
            {SOCIAL_LINKS.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition hover:bg-white/20"
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
