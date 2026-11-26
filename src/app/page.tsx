import Hero from "@/components/sections/Hero";
import ProblemMission from "@/components/sections/ProblemMission";
import Values from "@/components/sections/Values";
import Segments from "@/components/sections/Segments";
import AppShowcase from "@/components/sections/AppShowcase";
import Stats from "@/components/sections/Stats";
import Testimonials from "@/components/sections/Testimonials";
import FinalCta from "@/components/sections/FinalCta";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <ProblemMission />
      <Values />
      <Segments />
      <AppShowcase />
      <Stats />
      <Testimonials />
      <FinalCta />
    </main>
  );
}
