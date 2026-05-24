import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  Award,
  Compass,
  Eye,
  Flame,
  HeartHandshake,
  Sparkles,
  Target,
  Trophy,
  Users,
} from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { AnimatedCounter } from "@/components/shared/animated-counter";
import { achievements } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Us — Sheikhpura's Premium Fitness Brand",
  description:
    "Discover the story, mission, and community culture behind THE FITNESS ZONE — Sheikhpura's most trusted premium gym above SPICE HOTEL.",
};

const pillars = [
  {
    icon: Compass,
    title: "Mission",
    body: "To bring world-class fitness, coaching and lifestyle to every man and woman in Sheikhpura — without compromise, without excuses.",
  },
  {
    icon: Eye,
    title: "Vision",
    body: "To make Bihar synonymous with elite physiques and unstoppable mindsets — one rep, one transformation, one champion at a time.",
  },
  {
    icon: HeartHandshake,
    title: "Culture",
    body: "Discipline. Respect. Encouragement. We treat every member like family and every goal like our own.",
  },
];

const facilities = [
  { title: "Imported Strength Equipment", desc: "Commercial-grade racks, plates and machines." },
  { title: "Cardio Floor", desc: "Treadmills, ellipticals, bikes — climate-controlled." },
  { title: "Functional Turf", desc: "Sleds, ropes, kettlebells, TRX, plyo." },
  { title: "Women's Zone", desc: "Private, focused training space." },
  { title: "Locker & Shower", desc: "Spotless, hygienic, premium amenities." },
  { title: "InBody Analysis", desc: "Quarterly body composition reports." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        kicker="About The Fitness Zone"
        title="Forging Champions"
        highlight="Above Sheikhpura."
        subtitle="What started as a vision — a world-class gym in the heart of Bihar — is today a 500-strong family of athletes, professionals, and everyday people pursuing extraordinary."
        image="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=2000&q=80"
      />

      {/* Story */}
      <section className="py-20 md:py-28">
        <div className="container grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <span className="kicker">
              <Sparkles className="h-3 w-3" /> Our Story
            </span>
            <h2 className="mt-5 font-display text-4xl uppercase leading-[0.95] tracking-tight text-white md:text-5xl">
              From a small dream to{" "}
              <span className="text-gradient-fire">Sheikhpura&apos;s premier gym.</span>
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground">
              <p>
                THE FITNESS ZONE was born from a simple frustration — the
                people of Sheikhpura deserved better than half-equipped, dimly
                lit, uninspiring gyms. They deserved a place that felt as
                premium as the body they were trying to build.
              </p>
              <p>
                So we built it. Floor by floor, machine by machine, member by
                member. Above SPICE HOTEL, in the heart of the city, we
                created a space where housewives, students, professionals,
                athletes and seniors all train shoulder to shoulder — pushed
                by world-class coaches, surrounded by world-class equipment.
              </p>
              <p>
                Today, with 250+ documented transformations and a 4.4★ Google
                rating, we&apos;re proud to be the most loved fitness destination
                in the region — and we&apos;re only getting started.
              </p>
            </div>
            <Button asChild size="lg" className="mt-8">
              <Link href="/membership">Become A Member</Link>
            </Button>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="relative aspect-square overflow-hidden rounded-3xl border border-white/10">
              <Image
                src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1400&q=80"
                alt="The Fitness Zone interior"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 grid grid-cols-3 gap-2">
                <div className="glass-strong rounded-2xl p-3 text-center">
                  <p className="font-display text-2xl text-white">
                    <AnimatedCounter to={500} suffix="+" />
                  </p>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                    Members
                  </p>
                </div>
                <div className="glass-strong rounded-2xl p-3 text-center">
                  <p className="font-display text-2xl text-neon-red">
                    <AnimatedCounter to={250} suffix="+" />
                  </p>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                    Transformations
                  </p>
                </div>
                <div className="glass-strong rounded-2xl p-3 text-center">
                  <p className="font-display text-2xl text-amber-300">4.4★</p>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                    Google
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Pillars */}
      <section className="py-20 md:py-28">
        <div className="container">
          <SectionHeading
            kicker="Our Philosophy"
            title={
              <>
                Built On Three{" "}
                <span className="text-gradient-fire">Pillars.</span>
              </>
            }
            subtitle="Mission. Vision. Culture. Everything we do flows from these three commitments."
          />
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.1}>
                <div className="glass glow-on-hover h-full rounded-3xl p-8">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-neon-red/30 bg-neon-red/10 text-neon-red shadow-neon-soft">
                    <p.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-6 font-display text-2xl uppercase tracking-wider text-white">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {p.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-20 md:py-28">
        <div className="container">
          <SectionHeading
            kicker="By The Numbers"
            title={
              <>
                Achievements That{" "}
                <span className="text-gradient-fire">Speak.</span>
              </>
            }
          />
          <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
            {achievements.map((a, i) => (
              <Reveal key={a.label} delay={i * 0.05}>
                <div className="glass flex flex-col items-center gap-2 rounded-2xl p-6 text-center">
                  <a.icon className="h-6 w-6 text-neon-red" />
                  <p className="font-display text-3xl text-white">{a.value}</p>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                    {a.label}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section className="py-20 md:py-28">
        <div className="container">
          <SectionHeading
            kicker="Facilities"
            title={
              <>
                Every Detail.{" "}
                <span className="text-gradient-fire">Considered.</span>
              </>
            }
            subtitle="The little things that make a 60-minute workout feel like a luxury experience."
          />
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {facilities.map((f, i) => (
              <Reveal key={f.title} delay={i * 0.05}>
                <div className="glass rounded-2xl p-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-neon-red/15 text-neon-red">
                    <Flame className="h-4 w-4" />
                  </div>
                  <h3 className="mt-4 font-display text-lg uppercase tracking-wider text-white">
                    {f.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Journey CTA */}
      <section className="py-20 md:py-28">
        <div className="container">
          <Reveal>
            <div className="glass-strong relative overflow-hidden rounded-[2rem] p-10 md:p-16">
              <div
                aria-hidden
                className="absolute -top-20 right-0 h-72 w-72 rounded-full bg-neon-red/30 blur-3xl"
              />
              <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
                <div>
                  <span className="kicker">
                    <Target className="h-3 w-3" /> Your Journey
                  </span>
                  <h2 className="mt-5 font-display text-4xl uppercase leading-[0.95] tracking-tight text-white md:text-5xl">
                    The fitness journey{" "}
                    <span className="text-gradient-fire">you deserve.</span>
                  </h2>
                  <p className="mt-5 max-w-lg text-base text-muted-foreground">
                    Whether you&apos;re here to lose 20 kg, build your first
                    visible abs, or just walk taller — we&apos;ll meet you where
                    you are and pull you to where you want to go.
                  </p>
                  <Button asChild size="xl" className="mt-8">
                    <Link href="/membership">Start My Transformation</Link>
                  </Button>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { icon: Users, label: "Welcoming community" },
                    { icon: Award, label: "Expert coaching" },
                    { icon: Trophy, label: "Proven results" },
                    { icon: Flame, label: "Motivating energy" },
                  ].map((x) => (
                    <div
                      key={x.label}
                      className="glass flex items-center gap-3 rounded-2xl p-4"
                    >
                      <x.icon className="h-5 w-5 text-neon-red" />
                      <span className="text-sm font-semibold text-white">
                        {x.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
