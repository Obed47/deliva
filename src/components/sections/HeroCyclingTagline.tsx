"use client";

import { useEffect, useRef } from "react";
import Typed from "typed.js";
import { useReducedMotion } from "@/lib/useReducedMotion";

const PHRASES = ["Rapide.", "Transparent.", "Fiable."];

export default function HeroCyclingTagline() {
  const wordRef = useRef<HTMLSpanElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!wordRef.current || reducedMotion) return;

    const typed = new Typed(wordRef.current, {
      strings: PHRASES,
      typeSpeed: 50,
      backSpeed: 30,
      backDelay: 1500,
      loop: true,
      smartBackspace: true,
    });

    return () => typed.destroy();
  }, [reducedMotion]);

  return (
    <p className="mt-4 flex items-center gap-2 text-base font-medium text-navy/80">
      <span aria-hidden="true">
        Deliva, c&apos;est <span ref={wordRef} className="font-semibold text-carmin" />
      </span>
      <span className="sr-only">Deliva, c&apos;est rapide, transparent et fiable.</span>
    </p>
  );
}
