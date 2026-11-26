import Container from "@/components/layout/Container";
import MediaSlot from "@/components/media/MediaSlot";
import HeroHeading from "@/components/sections/HeroHeading";

export default function Hero() {
  return (
    <section className="relative flex min-h-[90vh] items-center overflow-hidden bg-navy">
      <MediaSlot
        src="/images/hero-home.jpg"
        alt="Livreur Deliva en ville"
        label="Photo hero — livreur Deliva en ville"
        aspectClassName="absolute inset-0"
        priority
        kenBurns
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/80 to-navy/40" />

      <Container className="relative">
        <HeroHeading
          eyebrow="Livraison du dernier kilomètre"
          title="Fluidifier le commerce en Afrique, une livraison à la fois."
          subtitle="Deliva connecte vendeurs, clients et partenaires de terrain grâce à une alliance efficace entre technologie et réseaux humains locaux."
        />
      </Container>
    </section>
  );
}
