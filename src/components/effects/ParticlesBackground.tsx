"use client";

import { useId, useMemo } from "react";
import { Particles, ParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import type { ISourceOptions } from "@tsparticles/engine";
import { useReducedMotion } from "@/lib/useReducedMotion";

export default function ParticlesBackground() {
  const id = useId();
  const reducedMotion = useReducedMotion();

  const options: ISourceOptions = useMemo(
    () => ({
      fullScreen: { enable: false },
      background: { color: "transparent" },
      fpsLimit: 60,
      particles: {
        number: { value: 30, density: { enable: true, width: 1200, height: 800 } },
        color: { value: ["#AD122A", "#0E1F2B"] },
        opacity: { value: 0.15 },
        size: { value: { min: 1, max: 3 } },
        move: {
          enable: true,
          speed: 0.4,
          direction: "none",
          random: true,
          straight: false,
          outModes: { default: "out" },
        },
        links: { enable: false },
      },
      detectRetina: true,
    }),
    [],
  );

  if (reducedMotion) return null;

  return (
    <ParticlesProvider init={loadSlim}>
      <Particles
        id={id}
        className="pointer-events-none absolute inset-0"
        options={options}
      />
    </ParticlesProvider>
  );
}
