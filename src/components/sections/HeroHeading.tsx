"use client";

import { motion } from "framer-motion";
import DownloadButtons from "@/components/brand/DownloadButtons";
import HeroCyclingTagline from "@/components/sections/HeroCyclingTagline";

interface HeroHeadingProps {
  eyebrow: string;
  title: string;
  subtitle: string;
}

export default function HeroHeading({ eyebrow, title, subtitle }: HeroHeadingProps) {
  return (
    <motion.div
      initial={{ y: 16 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="max-w-2xl"
    >
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-carmin">
        {eyebrow}
      </p>
      <h1 className="mt-4 text-4xl font-extrabold leading-tight text-navy sm:text-5xl lg:text-6xl">
        {title}
      </h1>
      <p className="mt-6 text-lg text-navy/70">{subtitle}</p>
      <HeroCyclingTagline />
      <DownloadButtons className="mt-8" variant="carmin" />
    </motion.div>
  );
}
