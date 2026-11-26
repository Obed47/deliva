import Container from "@/components/layout/Container";

// Illustrative placeholder numbers — swap for real figures before launch.
const STATS = [
  { label: "Livraisons effectuées", value: "25 000+" },
  { label: "Points relais partenaires", value: "150+" },
  { label: "Villes couvertes", value: "5" },
  { label: "Taux de satisfaction", value: "98%" },
];

export default function Stats() {
  return (
    <section className="bg-carmin py-16">
      <Container className="grid grid-cols-2 gap-8 text-center md:grid-cols-4">
        {STATS.map(({ label, value }) => (
          <div key={label}>
            <p className="text-4xl font-extrabold text-white">{value}</p>
            <p className="mt-2 text-sm text-white/80">{label}</p>
          </div>
        ))}
      </Container>
    </section>
  );
}
