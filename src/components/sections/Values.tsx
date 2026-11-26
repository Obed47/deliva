"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Eye, Zap, type LucideIcon } from "lucide-react";
import Container from "@/components/layout/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ParticlesBackground from "@/components/effects/ParticlesBackground";

interface Value {
  icon: LucideIcon;
  title: string;
  body: string;
}

const VALUES: Value[] = [
  {
    icon: ShieldCheck,
    title: "Confiance",
    body: "Garantir une sécurité absolue grâce à la vérification rigoureuse des mototaxis partenaires et à un réseau de points relais physiques agréés.",
  },
  {
    icon: Eye,
    title: "Transparence",
    body: "Assurer une visibilité totale et en temps réel à chaque étape du parcours, du ramassage chez le vendeur jusqu'à la remise en point relais ou au client.",
  },
  {
    icon: Zap,
    title: "Rapidité",
    body: "Éliminer les lenteurs de livraison grâce à une gestion dynamique des flottes et à un maillage territorial de proximité.",
  },
];

export default function Values() {
  return (
    <section className="relative overflow-hidden bg-white py-20 sm:py-28">
      <ParticlesBackground />
      <Container className="relative z-10">
        <SectionHeading
          eyebrow="Nos valeurs"
          title="Ce qui guide chaque livraison"
        />

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {VALUES.map(({ icon: Icon, title, body }, index) => (
            <motion.div
              key={title}
              initial={{ y: 24 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
              className="rounded-2xl border border-navy/10 bg-offwhite p-8"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-white">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-6 text-xl font-bold text-navy">{title}</h3>
              <p className="mt-3 text-navy/70">{body}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
