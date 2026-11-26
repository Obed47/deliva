import Container from "@/components/layout/Container";
import SectionHeading from "@/components/ui/SectionHeading";

export default function ProblemMission() {
  return (
    <section className="bg-offwhite py-20 sm:py-28">
      <Container className="flex flex-col gap-16 lg:flex-row lg:gap-12">
        <SectionHeading
          eyebrow="Le contexte"
          title="Le défi du dernier kilomètre"
          subtitle="Au Cameroun et dans les métropoles africaines, Deliva résout le défi majeur du « dernier kilomètre » pour le e-commerce et le commerce sur les réseaux sociaux."
        />
        <SectionHeading
          eyebrow="Notre mission"
          title="Une livraison rapide, transparente, fiable"
          subtitle="Offrir aux vendeurs des marketplaces et aux acheteurs des solutions de livraison ultra-rapides, transparentes et totalement fiables, appuyées par un réseau de points relais de confiance et une flotte agile."
        />
      </Container>
    </section>
  );
}
