import Container from "@/components/layout/Container";
import MediaSlot from "@/components/media/MediaSlot";
import HeroHeading from "@/components/sections/HeroHeading";
import HeroDotPattern from "@/components/sections/HeroDotPattern";
import HeroIconBadges from "@/components/sections/HeroIconBadges";

export default function Hero() {
  return (
    <section className="relative flex min-h-[90vh] items-center overflow-hidden bg-offwhite">
      <Container className="relative grid items-center gap-12 lg:grid-cols-2">
        <HeroHeading
          eyebrow="Livraison du dernier kilomètre"
          title="Fluidifier le commerce en Afrique, une livraison à la fois."
          subtitle="Deliva connecte vendeurs, clients et partenaires de terrain grâce à une alliance efficace entre technologie et réseaux humains locaux."
        />

        <div className="relative h-[340px] sm:h-[440px] lg:h-[540px]">
          <HeroDotPattern />
          <div className="absolute left-1/2 top-1/2 aspect-square h-[78%] -translate-x-[42%] -translate-y-1/2 rounded-full bg-carmin" />
          <MediaSlot
            src="/images/hero-home.jpg"
            alt="Livreur Deliva"
            label="Photo détourée — livreur Deliva (fond transparent)"
            aspectClassName="absolute inset-0"
            className="mix-blend-multiply"
            fit="contain"
            priority
          />
          <HeroIconBadges />
        </div>
      </Container>
    </section>
  );
}
