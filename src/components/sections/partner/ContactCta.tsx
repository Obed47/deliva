import { Phone, Mail } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import Container from "@/components/layout/Container";
import SectionHeading from "@/components/ui/SectionHeading";

export default function ContactCta() {
  return (
    <section className="bg-carmin py-20 sm:py-28">
      <Container className="flex flex-col items-center text-center">
        <SectionHeading
          title="Parlons de votre candidature"
          subtitle="Contactez l'équipe Deliva par le canal qui vous convient le mieux."
          light
        />

        {/* TODO: replace placeholder contact details with real ones before launch */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href="https://wa.me/000000000000"
            className="flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-navy transition hover:bg-white/90"
          >
            <FaWhatsapp className="h-5 w-5 text-carmin" aria-hidden="true" />
            WhatsApp
          </a>
          <a
            href="tel:+000000000000"
            className="flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-navy transition hover:bg-white/90"
          >
            <Phone className="h-5 w-5 text-carmin" aria-hidden="true" />
            Appeler
          </a>
          <a
            href="mailto:partenaires@deliva.africa"
            className="flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-navy transition hover:bg-white/90"
          >
            <Mail className="h-5 w-5 text-carmin" aria-hidden="true" />
            Email
          </a>
        </div>
      </Container>
    </section>
  );
}
