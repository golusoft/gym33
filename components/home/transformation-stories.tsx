"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Quote, TrendingDown, TrendingUp } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { transformations } from "@/lib/data";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function TransformationStories() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="container">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              kicker="Real Stories"
              title={
                <>
                  Transformations,{" "}
                  <span className="text-gradient-fire">Not Promises.</span>
                </>
              }
              subtitle="250+ documented before/after journeys. Every body is different — every result is real."
              align="left"
            />

            <Button asChild size="lg" className="mt-8">
              <Link href="/transformations">View All Transformations</Link>
            </Button>
          </div>

          <div className="grid gap-5 lg:col-span-7 sm:grid-cols-2">
            {transformations.map((t, i) => {
              const lostWeight = t.before > t.after;
              const diff = Math.abs(t.before - t.after);
              return (
                <motion.article
                  key={t.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.6, delay: i * 0.08 }}
                  className="group relative overflow-hidden rounded-3xl border border-white/10 bg-black"
                >
                  <div className="relative aspect-[4/5]">
                    <Image
                      src={t.image}
                      alt={`${t.name} transformation`}
                      fill
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"
                    />
                    <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-neon-red/40 bg-black/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-md">
                      {lostWeight ? (
                        <TrendingDown className="h-3 w-3 text-neon-red" />
                      ) : (
                        <TrendingUp className="h-3 w-3 text-neon-red" />
                      )}
                      {lostWeight ? "-" : "+"}
                      {diff} {t.metric}
                    </div>

                    <div className="absolute inset-x-0 bottom-0 p-5">
                      <p className="text-xs uppercase tracking-[0.2em] text-neon-red">
                        {t.program}
                      </p>
                      <p className="font-display text-xl uppercase tracking-wider text-white">
                        {t.name}
                      </p>
                      <div className="mt-3 flex items-start gap-2 text-xs italic leading-relaxed text-white/80">
                        <Quote className="mt-0.5 h-4 w-4 shrink-0 text-neon-red" />
                        <span>{t.quote}</span>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
