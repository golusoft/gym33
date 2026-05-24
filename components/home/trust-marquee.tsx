"use client";

import { Sparkle } from "lucide-react";
import { Marquee } from "@/components/shared/marquee";
import { trustBrands } from "@/lib/data";

export function TrustMarquee() {
  return (
    <div className="relative border-y border-white/10 bg-black/50 py-6 backdrop-blur">
      <Marquee speed="slow">
        {trustBrands.map((b, i) => (
          <div
            key={i}
            className="flex items-center gap-3 px-2 font-display text-base uppercase tracking-[0.3em] text-white/60 md:text-lg"
          >
            <Sparkle className="h-3.5 w-3.5 text-neon-red" />
            {b}
          </div>
        ))}
      </Marquee>
    </div>
  );
}
