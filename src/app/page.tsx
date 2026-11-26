import Hero from "@/components/sections/Hero";
import ProblemMission from "@/components/sections/ProblemMission";
import Values from "@/components/sections/Values";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <ProblemMission />
      <Values />
    </main>
  );
}
