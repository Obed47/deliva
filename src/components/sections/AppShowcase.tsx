import { Radar, ShieldCheck, MapPinned } from "lucide-react";
import Container from "@/components/layout/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import DownloadButtons from "@/components/brand/DownloadButtons";
import PhoneMockup from "@/components/sections/PhoneMockup";

const FEATURES = [
  {
    icon: Radar,
    text: "Suivi en temps réel de votre colis, du ramassage à la remise.",
  },
  {
    icon: ShieldCheck,
    text: "Sécurité des colis assurée par des partenaires vérifiés.",
  },
  {
    icon: MapPinned,
    text: "Un maillage de points relais de proximité partout en ville.",
  },
];

export default function AppShowcase() {
  return (
    <section className="bg-navy py-20 sm:py-28">
      <Container className="grid items-center gap-16 lg:grid-cols-2">
        <div className="order-2 lg:order-1">
          <SectionHeading
            eyebrow="L'application"
            title="Toute la livraison, dans votre poche"
            light
          />

          <ul className="mt-8 space-y-5">
            {FEATURES.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-start gap-3">
                <Icon className="mt-0.5 h-5 w-5 shrink-0 text-carmin" aria-hidden="true" />
                <span className="text-white/90">{text}</span>
              </li>
            ))}
          </ul>

          <DownloadButtons className="mt-10" />
        </div>

        <div className="order-1 lg:order-2">
          <PhoneMockup />
        </div>
      </Container>
    </section>
  );
}
