import Container from "@/components/layout/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ParticlesBackground from "@/components/effects/ParticlesBackground";

const STEPS = [
  {
    number: "1",
    title: "Contactez-nous",
    body: "Faites-nous part de votre intérêt par WhatsApp, téléphone ou email.",
  },
  {
    number: "2",
    title: "Vérification du véhicule ou du commerce",
    body: "Nos équipes effectuent une vérification rigoureuse, gage de confiance pour tout le réseau.",
  },
  {
    number: "3",
    title: "Rejoignez le réseau Deliva",
    body: "Une fois validé, commencez à recevoir des courses ou à accueillir des colis en point relais.",
  },
];

export default function HowToJoin() {
  return (
    <section className="relative overflow-hidden bg-white py-20 sm:py-28">
      <ParticlesBackground />
      <Container className="relative z-10">
        <SectionHeading eyebrow="Comment ça marche" title="Trois étapes pour nous rejoindre" />

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {STEPS.map(({ number, title, body }) => (
            <div key={number} className="rounded-2xl border border-navy/10 bg-offwhite p-8">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-carmin text-lg font-bold text-white">
                {number}
              </span>
              <h3 className="mt-6 text-xl font-bold text-navy">{title}</h3>
              <p className="mt-3 text-navy/70">{body}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
