"use client";

import { useEffect, useState } from "react";
import { MapPin, Package } from "lucide-react";
import { useReducedMotion } from "@/lib/useReducedMotion";

const LOOP_DURATION_MS = 9000;
const START_ETA_MIN = 12;

const ROUTE_START = { x: 40, y: 160 };
const ROUTE_CONTROL_1 = { x: 90, y: 100 };
const ROUTE_CONTROL_2 = { x: 150, y: 140 };
const ROUTE_END = { x: 210, y: 70 };

function pointOnRoute(t: number) {
  const mt = 1 - t;
  return {
    x:
      mt ** 3 * ROUTE_START.x +
      3 * mt ** 2 * t * ROUTE_CONTROL_1.x +
      3 * mt * t ** 2 * ROUTE_CONTROL_2.x +
      t ** 3 * ROUTE_END.x,
    y:
      mt ** 3 * ROUTE_START.y +
      3 * mt ** 2 * t * ROUTE_CONTROL_1.y +
      3 * mt * t ** 2 * ROUTE_CONTROL_2.y +
      t ** 3 * ROUTE_END.y,
  };
}

export default function PhoneMockupDelivery() {
  const reducedMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;

    let frameId: number;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = (now - start) % LOOP_DURATION_MS;
      setProgress(elapsed / LOOP_DURATION_MS);
      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [reducedMotion]);

  const displayProgress = reducedMotion ? 0.5 : progress;
  const position = pointOnRoute(displayProgress);
  const progressPercent = Math.round(displayProgress * 100);
  const etaMinutes = Math.max(0, Math.ceil(START_ETA_MIN * (1 - displayProgress)));

  return (
    <>
      <div className="relative h-56 bg-gradient-to-br from-offwhite to-navy/10">
        <MapPin className="absolute left-10 top-10 h-5 w-5 text-carmin" aria-hidden="true" />
        <MapPin className="absolute right-12 top-20 h-5 w-5 text-navy/60" aria-hidden="true" />
        <MapPin className="absolute bottom-16 left-16 h-6 w-6 text-carmin" aria-hidden="true" />
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 280 224"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M40 160 C 90 100, 150 140, 210 70"
            stroke="#AD122A"
            strokeWidth="3"
            strokeDasharray="2 10"
            strokeLinecap="round"
          />
        </svg>
        <div
          className="absolute flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-carmin text-white shadow-md"
          style={{ left: `${(position.x / 280) * 100}%`, top: `${(position.y / 224) * 100}%` }}
          aria-hidden="true"
        >
          <Package className="h-3.5 w-3.5" />
        </div>
      </div>

      <div className="space-y-3 rounded-t-2xl bg-white p-5 pb-8">
        <div className="flex items-center gap-2">
          <Package className="h-5 w-5 text-carmin" aria-hidden="true" />
          <p className="text-sm font-bold text-navy">Colis en route</p>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-navy/10">
          <div
            className="h-full rounded-full bg-carmin"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <p className="text-xs text-navy/60">Arrivée estimée dans {etaMinutes} min</p>
      </div>
    </>
  );
}
