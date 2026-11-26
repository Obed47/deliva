import type { Metadata } from "next";
import PartnerHero from "@/components/sections/partner/PartnerHero";
import WhyJoin from "@/components/sections/partner/WhyJoin";
import HowToJoin from "@/components/sections/partner/HowToJoin";
import ContactCta from "@/components/sections/partner/ContactCta";

export const metadata: Metadata = {
  title: "Devenir partenaire — Deliva Express",
  description:
    "Rejoignez le réseau de partenaires de terrain Deliva : conducteurs de mototaxis et commerçants de quartier hébergeant un point relais.",
};

export default function DevenirPartenairePage() {
  return (
    <main className="flex-1">
      <PartnerHero />
      <WhyJoin />
      <HowToJoin />
      <ContactCta />
    </main>
  );
}
