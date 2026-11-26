import Link from "next/link";
import Logo from "@/components/brand/Logo";
import DownloadButtons from "@/components/brand/DownloadButtons";
import Container from "@/components/layout/Container";
import MobileMenuToggle from "@/components/layout/MobileMenuToggle";

const NAV_LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/devenir-partenaire", label: "Devenir partenaire" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-navy/95 backdrop-blur">
      <Container className="relative flex h-16 items-center justify-between">
        <Link href="/" aria-label="Deliva Express — accueil">
          <Logo variant="white" />
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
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

        <div className="hidden md:block">
          <DownloadButtons />
        </div>

        <MobileMenuToggle />
      </Container>
    </header>
  );
}
