import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Award, Star, Trophy, Users } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { trainers } from "@/lib/data";
import { waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Coaches — Certified Trainers in Sheikhpura",
  description:
    "Meet the certified, results-driven coaches at THE FITNESS ZONE. Strength, fat-loss, women's fitness, functional training and more.",
};

export default function TrainersPage() {
  return (
    <>
      <PageHero
        kicker="Our Coaches"
        title="Coached By"
        highlight="Champions."
        subtitle="Eight elite trainers. 50+ certifications. 600+ transformations. The difference between you and your best self is right here."
        image="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=2000&q=80"
      />

      {/* Trainers grid */}
      <section className="py-20 md:py-28">
        <div className="container">
          <div className="grid gap-8 lg:grid-cols-2">
            {trainers.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.08}>
                <article className="group relative grid grid-cols-1 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl sm:grid-cols-2">
                  <div className="relative aspect-[4/5] sm:aspect-auto">
                    <Image
                      src={t.image}
                      alt={t.name}
                      fill
                      sizes="(max-width: 640px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent sm:bg-gradient-to-r sm:from-transparent sm:to-black/40"
                    />
                  </div>
                  <div className="p-7 md:p-8">
                    <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-neon-red">
                      <Star className="h-3 w-3 fill-neon-red" /> Lead Coach
                    </div>
                    <h3 className="mt-3 font-display text-3xl uppercase leading-tight tracking-wider text-white">
                      {t.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">{t.role}</p>

                    <p className="mt-5 text-sm leading-relaxed text-white/85">
                      {t.bio}
                    </p>

                    <div className="mt-6 grid grid-cols-3 gap-2 text-center">
                      <div className="glass rounded-xl p-3">
                        <p className="font-display text-2xl text-white">
                          {t.experience}+
                        </p>
                        <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                          years
                        </p>
                      </div>
                      <div className="glass rounded-xl p-3">
                        <p className="font-display text-2xl text-neon-red">
                          {t.clients}+
                        </p>
                        <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                          clients
                        </p>
                      </div>
                      <div className="glass rounded-xl p-3">
                        <p className="font-display text-2xl text-amber-300">
                          {t.certs.length}
                        </p>
                        <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                          certs
                        </p>
                      </div>
                    </div>

                    <div className="mt-5">
                      <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                        Specialties
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {t.specialties.map((s) => (
                          <span
                            key={s}
                            className="rounded-full border border-neon-red/30 bg-neon-red/10 px-3 py-1 text-[11px] font-semibold text-neon-red"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-5">
                      <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                        Certifications
                      </p>
                      <div className="mt-2 flex items-center gap-2 text-sm text-white/90">
                        <Award className="h-4 w-4 text-amber-400" />
                        {t.certs.join(" · ")}
                      </div>
                    </div>

                    <Button asChild size="default" className="mt-7 w-full">
                      <a
                        href={waLink(
                          `Hi! I'd like to book a personal training session with ${t.name} at THE FITNESS ZONE.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Book Session With {t.name.split(" ")[0]}
                      </a>
                    </Button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Combined stats */}
      <section className="py-20 md:py-28">
        <div className="container">
          <SectionHeading
            kicker="The Coaching Force"
            title={
              <>
                Combined{" "}
                <span className="text-gradient-fire">Results.</span>
              </>
            }
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Trophy, value: "595+", label: "Total clients trained" },
              { icon: Users, value: "8", label: "Elite coaches on floor" },
              { icon: Award, value: "27+", label: "International certifications" },
              { icon: Star, value: "4.9★", label: "Avg trainer rating" },
            ].map((s, i) => (
              <Reveal key={s.label} delay={i * 0.05}>
                <div className="glass flex flex-col items-center gap-2 rounded-2xl p-6 text-center">
                  <s.icon className="h-6 w-6 text-neon-red" />
                  <p className="font-display text-3xl text-white">{s.value}</p>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                    {s.label}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-center gap-3">
            <Button asChild size="xl">
              <Link href="/membership">Join With A Coach</Link>
            </Button>
            <Button asChild size="xl" variant="ghost">
              <a href={waLink()} target="_blank" rel="noopener noreferrer">
                Talk To Us On WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
