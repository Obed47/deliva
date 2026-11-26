import Container from "@/components/layout/Container";
import MediaSlot from "@/components/media/MediaSlot";
import HeroHeading from "@/components/sections/HeroHeading";
import HeroSpeedLines from "@/components/sections/HeroSpeedLines";

export default function Hero() {
  return (
    <section className="relative flex min-h-[90vh] items-center overflow-hidden bg-navy">
      <Container className="relative grid items-center gap-12 lg:grid-cols-2">
        <HeroHeading
          eyebrow="Livraison du dernier kilomètre"
          title="Fluidifier le commerce en Afrique, une livraison à la fois."
          subtitle="Deliva connecte vendeurs, clients et partenaires de terrain grâce à une alliance efficace entre technologie et réseaux humains locaux."
        />

        <div className="relative h-[320px] sm:h-[420px] lg:h-[560px]">
          <HeroSpeedLines />
          <MediaSlot
            src="/images/hero-home.jpg"
            alt="Livreur Deliva en ville"
            label="Photo hero — livreur Deliva en ville"
            aspectClassName="absolute inset-0"
            className="z-10 rounded-2xl"
            priority
            kenBurns
          />
        </div>
      </Container>
    </section>
  );
}
