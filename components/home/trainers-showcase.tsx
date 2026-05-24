"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Award, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/shared/section-heading";
import { trainers } from "@/lib/data";

export function TrainersShowcase() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="container">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            kicker="Meet The Coaches"
            title={
              <>
                Coached By{" "}
                <span className="text-gradient-fire">Champions.</span>
              </>
            }
            subtitle="Eight elite coaches. One mission — your transformation."
            align="left"
          />
          <Button asChild size="lg" variant="ghost">
            <Link href="/trainers">All Trainers</Link>
          </Button>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {trainers.map((t, i) => (
            <motion.article
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.06 }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-black"
            >
              <div className="relative aspect-[3/4]">
                <Image
                  src={t.image}
                  alt={t.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"
                />

                {/* Stats top */}
                <div className="absolute left-4 right-4 top-4 flex items-center justify-between">
                  <div className="rounded-full border border-white/15 bg-black/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-md">
                    {t.experience}+ yrs
                  </div>
                  <div className="rounded-full border border-neon-red/40 bg-neon-red/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-neon-red backdrop-blur-md">
                    {t.clients}+ clients
                  </div>
                </div>

                {/* Bottom info */}
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="font-display text-xl uppercase tracking-wider text-white">
                    {t.name}
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-[0.2em] text-neon-red">
                    {t.role}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {t.specialties.map((s) => (
                      <span
                        key={s}
                        className="rounded-full border border-white/10 bg-white/[0.06] px-2.5 py-0.5 text-[10px] text-white/80 backdrop-blur-sm"
                      >
                        {s}
                      </span>
                    ))}
                  </div>

                  <div className="mt-3 flex items-center gap-2 text-[11px] text-muted-foreground">
                    <Award className="h-3 w-3 text-amber-400" />
                    {t.certs.join(" · ")}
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
