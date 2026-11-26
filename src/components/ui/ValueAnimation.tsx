"use client";

import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import { useReducedMotion } from "@/lib/useReducedMotion";

interface ValueAnimationProps {
  src: string;
  className?: string;
}

export default function ValueAnimation({ src, className }: ValueAnimationProps) {
  const reducedMotion = useReducedMotion();

  return (
    <DotLottieReact
      src={src}
      loop
      autoplay={!reducedMotion}
      className={className}
      aria-hidden="true"
    />
  );
}
