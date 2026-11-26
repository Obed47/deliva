import Container from "@/components/layout/Container";
import MediaSlot from "@/components/media/MediaSlot";

export default function PartnerHero() {
  return (
    <section className="relative flex min-h-[60vh] items-center overflow-hidden bg-navy">
      <MediaSlot
        src="/images/partner-hero.jpg"
        alt="Partenaire moto-taxi ou point relais Deliva"
        label="Photo — partenaire moto-taxi ou point relais"
        aspectClassName="absolute inset-0"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/80 to-navy/40" />

      <Container className="relative max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/70">
          Rejoignez le réseau
        </p>
        <h1 className="mt-4 text-4xl font-extrabold leading-tight text-white sm:text-5xl">
          Devenez partenaire Deliva
        </h1>
        <p className="mt-6 text-lg text-white/80">
          Conducteurs de mototaxis professionnels et commerçants de quartier : rejoignez
          le réseau de partenaires de terrain qui fait vivre la livraison Deliva.
        </p>
      </Container>
    </section>
  );
}
