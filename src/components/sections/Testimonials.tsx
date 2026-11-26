// Placeholder content — replace with real testimonials before launch.
import { User } from "lucide-react";
import Container from "@/components/layout/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ParticlesBackground from "@/components/effects/ParticlesBackground";

const PLACEHOLDER_COUNT = 3;

export default function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-white py-20 sm:py-28">
      <ParticlesBackground />
      <Container className="relative z-10">
        <SectionHeading eyebrow="Ils en parlent" title="Ce que disent nos utilisateurs" />

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {Array.from({ length: PLACEHOLDER_COUNT }).map((_, index) => (
            <div
              key={index}
              className="flex flex-col gap-4 rounded-2xl border border-navy/10 bg-offwhite p-8"
            >
              <p className="text-lg text-navy/80">« Témoignage à venir »</p>
              <div className="mt-auto flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-navy/10">
                  <User className="h-5 w-5 text-navy/50" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-semibold text-navy">Nom à venir</p>
                  <p className="text-sm text-navy/60">Rôle à venir</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
