import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Container from "@/components/layout/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import MediaSlot from "@/components/media/MediaSlot";

const SEGMENTS = [
  {
    key: "vendeurs",
    title: "Vendeurs & marketplaces",
    image: "/images/segment-vendeurs.jpg",
    label: "Photo — vendeur préparant une commande",
    body: "Commerçants ayant besoin d'une prise en charge logistique immédiate et automatisée dès la validation d'une vente.",
  },
  {
    key: "clients",
    title: "Clients finaux",
    image: "/images/segment-clients.jpg",
    label: "Photo — client recevant un colis",
    body: "Acheteurs urbains exigeant une réception rapide, sécurisée et traçable de leurs commandes.",
  },
  {
    key: "partenaires",
    title: "Partenaires de terrain",
    image: "/images/segment-partenaires.jpg",
    label: "Photo — livreur moto-taxi partenaire",
    body: "Conducteurs de mototaxis professionnels et commerçants de quartier abritant les points relais.",
  },
];

export default function Segments() {
  return (
    <section className="bg-offwhite py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow="Pour qui" title="Un réseau pensé pour chacun" />

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {SEGMENTS.map((segment) => (
            <div
              key={segment.key}
              className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm"
            >
              <MediaSlot
                src={segment.image}
                alt={segment.title}
                label={segment.label}
                aspectClassName="aspect-[4/5]"
              />
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-bold text-navy">{segment.title}</h3>
                <p className="mt-3 flex-1 text-navy/70">{segment.body}</p>
                {segment.key === "partenaires" && (
                  <Link
                    href="/devenir-partenaire"
                    className="mt-4 inline-flex items-center gap-2 font-semibold text-carmin transition hover:text-carmin/80"
                  >
                    Devenir partenaire
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
