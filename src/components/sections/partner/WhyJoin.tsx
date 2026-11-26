import { Wallet, Clock, Users, Store } from "lucide-react";
import Container from "@/components/layout/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import MediaSlot from "@/components/media/MediaSlot";

const BENEFITS = [
  { icon: Wallet, text: "Un revenu complémentaire grâce aux livraisons Deliva." },
  { icon: Clock, text: "La flexibilité de choisir vos horaires de disponibilité." },
  { icon: Users, text: "L'appui d'un réseau de confiance et de partenaires vérifiés." },
  { icon: Store, text: "Une visibilité locale accrue pour votre commerce comme point relais." },
];

export default function WhyJoin() {
  return (
    <section className="bg-offwhite py-20 sm:py-28">
      <Container className="grid items-center gap-16 lg:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow="Pourquoi nous rejoindre"
            title="Des avantages concrets, dès le premier jour"
          />

          <ul className="mt-8 space-y-5">
            {BENEFITS.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-start gap-3">
                <Icon className="mt-0.5 h-5 w-5 shrink-0 text-carmin" aria-hidden="true" />
                <span className="text-navy/80">{text}</span>
              </li>
            ))}
          </ul>
        </div>

        <MediaSlot
          src="/images/partner-secondary.jpg"
          alt="Partenaire Deliva en activité"
          label="Photo — partenaire en activité"
          aspectClassName="aspect-[4/3]"
          className="rounded-2xl"
        />
      </Container>
    </section>
  );
}
