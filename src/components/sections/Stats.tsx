import Container from "@/components/layout/Container";

const STATS = [
  { label: "Livraisons effectuées", value: "—" }, // TODO: remplacer par la vraie statistique avant mise en ligne
  { label: "Points relais partenaires", value: "—" }, // TODO: remplacer par la vraie statistique avant mise en ligne
  { label: "Villes couvertes", value: "—" }, // TODO: remplacer par la vraie statistique avant mise en ligne
  { label: "Taux de satisfaction", value: "—" }, // TODO: remplacer par la vraie statistique avant mise en ligne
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
