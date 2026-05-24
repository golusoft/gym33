"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Clock, Target } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { programs } from "@/lib/data";

export function Programs() {
  return (
    <section className="relative py-24 md:py-32">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-neon-red/40 to-transparent"
      />

      <div className="container">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            kicker="Fitness Programs"
            title={
              <>
                Find Your Path.{" "}
                <span className="text-gradient-fire">Master It.</span>
              </>
            }
            subtitle="Six elite programs engineered around real Bihar bodies — and real, measurable transformation."
            align="left"
          />
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {programs.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.06 }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-black"
            >
              {/* Image */}
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform [transition-duration:1500ms] group-hover:scale-110"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-tr from-neon-red/0 to-transparent transition-all duration-500 group-hover:from-neon-red/30"
                />

                {/* Icon badge */}
                <div className="absolute left-5 top-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-black/60 text-neon-red backdrop-blur-md">
                  <p.icon className="h-5 w-5" />
                </div>

                {/* Hover arrow */}
                <div className="absolute right-5 top-5 flex h-10 w-10 -translate-y-1 items-center justify-center rounded-full bg-neon-red text-white opacity-0 shadow-neon transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <ArrowUpRight className="h-4 w-4" />
                </div>

                {/* Bottom content */}
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h3 className="font-display text-2xl uppercase leading-tight tracking-wider text-white">
                    {p.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm text-white/75">
                    {p.desc}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] uppercase tracking-wider text-muted-foreground">
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-neon-red" />
                      {p.duration}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Target className="h-3.5 w-3.5 text-neon-red" />
                      {p.level}
                    </span>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
