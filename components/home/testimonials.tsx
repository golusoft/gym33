"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { Marquee } from "@/components/shared/marquee";
import { testimonials } from "@/lib/data";

function TestimonialCard({
  t,
}: {
  t: (typeof testimonials)[number];
}) {
  return (
    <div className="glass relative w-[340px] shrink-0 rounded-3xl p-6 sm:w-[380px]">
      <Quote className="absolute right-5 top-5 h-7 w-7 text-neon-red/30" />
      <div className="flex items-center gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={
              i < t.rating
                ? "h-4 w-4 fill-amber-400 text-amber-400"
                : "h-4 w-4 text-white/20"
            }
          />
        ))}
      </div>
      <p className="mt-4 text-sm leading-relaxed text-white/85">
        &ldquo;{t.quote}&rdquo;
      </p>
      <div className="mt-5 flex items-center gap-3 border-t border-white/10 pt-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-neon-red/15 text-sm font-bold text-neon-red">
          {t.name.charAt(0)}
        </div>
        <div>
          <p className="text-sm font-semibold text-white">{t.name}</p>
          <p className="text-xs text-muted-foreground">{t.role}</p>
        </div>
      </div>
    </div>
  );
}

export function Testimonials() {
  const half = Math.ceil(testimonials.length / 2);
  const row1 = testimonials.slice(0, half);
  const row2 = testimonials.slice(half);

  return (
    <section className="relative py-24 md:py-32">
      <div className="container">
        <SectionHeading
          kicker="What Members Say"
          title={
            <>
              Trusted By Sheikhpura&apos;s{" "}
              <span className="text-gradient-fire">Most Driven.</span>
            </>
          }
          subtitle="Real stories from members who walked in skeptical and walked out unstoppable."
        />
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mt-16 space-y-6"
      >
        <Marquee speed="slow">
          {row1.map((t, i) => (
            <TestimonialCard key={`r1-${i}`} t={t} />
          ))}
        </Marquee>
        <Marquee speed="slow" reverse>
          {row2.map((t, i) => (
            <TestimonialCard key={`r2-${i}`} t={t} />
          ))}
        </Marquee>
      </motion.div>
    </section>
  );
}
