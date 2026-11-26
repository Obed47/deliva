import Container from "@/components/layout/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import DownloadButtons from "@/components/brand/DownloadButtons";

export default function FinalCta() {
  return (
    <section className="bg-carmin py-20 sm:py-28">
      <Container className="flex flex-col items-center text-center">
        <SectionHeading
          title="Prêt à essayer Deliva ?"
          subtitle="Téléchargez l'application et suivez vos livraisons en toute confiance."
          light
        />
        <DownloadButtons className="mt-8 justify-center" />
      </Container>
    </section>
  );
}
