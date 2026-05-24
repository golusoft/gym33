"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Calendar,
  ChevronDown,
  Phone,
  Play,
  Star,
  Trophy,
  Users,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimatedCounter } from "@/components/shared/animated-counter";
import { heroStats } from "@/lib/data";
import { site, telLink, waLink } from "@/lib/site";

export function Hero() {
  return (
    <section className="relative isolate min-h-[100svh] overflow-hidden pt-20">
      {/* Background image */}
      <div className="absolute inset-0 -z-20">
        <Image
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=2400&q=85"
          alt="THE FITNESS ZONE — premium gym interior"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Overlays */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-b from-black/85 via-black/70 to-black"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-r from-black/90 via-black/40 to-transparent"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-grid mask-fade-b opacity-30"
      />

      {/* Animated red glows */}
      <motion.div
        aria-hidden
        className="absolute right-[10%] top-[18%] h-[420px] w-[420px] rounded-full bg-neon-red/30 blur-[140px]"
        animate={{ opacity: [0.5, 0.8, 0.5], scale: [1, 1.1, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="absolute -bottom-20 left-[5%] h-[360px] w-[360px] rounded-full bg-neon-red/25 blur-[140px]"
        animate={{ opacity: [0.4, 0.7, 0.4], scale: [1, 1.15, 1] }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1.2,
        }}
      />

      <div className="container relative grid min-h-[calc(100svh-5rem)] items-center gap-12 py-16 lg:grid-cols-12">
        {/* Left: copy */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="kicker mb-6"
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-neon-red shadow-[0_0_10px_rgba(255,45,45,0.9)]" />
            Sheikhpura&apos;s #1 Premium Gym · Above SPICE HOTEL
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="font-display text-5xl uppercase leading-[0.92] tracking-tight text-white sm:text-7xl lg:text-[8rem]"
          >
            Push Harder
            <br />
            <span className="text-gradient-fire">Than Yesterday.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-white/80 md:text-lg"
          >
            Step inside Bihar&apos;s most cinematic, results-driven training
            facility. World-class equipment. Elite coaches. A community
            engineered to forge your strongest, most confident self.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mt-10 flex flex-wrap gap-3"
          >
            <Button asChild size="xl" className="animate-pulse-neon">
              <Link href="/membership">
                Join Now <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="xl" variant="ghost">
              <a href={waLink("Hi! I want to book my FREE trial session at THE FITNESS ZONE.")} target="_blank" rel="noopener noreferrer">
                <Calendar className="h-4 w-4" /> Free Trial
              </a>
            </Button>
            <Button asChild size="xl" variant="outline">
              <a href={telLink} aria-label={`Call ${site.phone}`}>
                <Phone className="h-4 w-4" /> Call Now
              </a>
            </Button>
          </motion.div>

          {/* Google review chip + watch tour */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="mt-10 flex flex-wrap items-center gap-6"
          >
            <div className="flex items-center gap-3 rounded-full border border-amber-400/25 bg-black/40 px-4 py-2 backdrop-blur-md">
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-amber-400 text-amber-400"
                  />
                ))}
              </div>
              <div className="text-sm">
                <span className="font-bold text-white">{site.rating}</span>
                <span className="ml-1 text-white/60">
                  ({site.reviews} Google reviews)
                </span>
              </div>
            </div>

            <button
              type="button"
              className="group flex items-center gap-3 text-sm font-semibold text-white"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/5 backdrop-blur-md transition-all group-hover:border-neon-red/60 group-hover:shadow-neon-soft">
                <Play className="h-4 w-4 fill-white text-white transition group-hover:fill-neon-red group-hover:text-neon-red" />
              </span>
              <span className="uppercase tracking-wider">Watch Gym Tour</span>
            </button>
          </motion.div>
        </div>

        {/* Right: floating glass cards */}
        <div className="relative hidden lg:col-span-5 lg:block">
          <div className="relative h-[560px] perspective-1000">
            {/* Card 1 — review */}
            <motion.div
              initial={{ opacity: 0, x: 40, y: -10 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.9, delay: 0.5, ease: "easeOut" }}
              className="absolute right-0 top-4 w-[320px] animate-float"
            >
              <div className="glass-strong rounded-3xl p-5 shadow-glass">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-amber-400/20 text-amber-300">
                    <Star className="h-5 w-5 fill-amber-300" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">
                      {site.rating} / 5 on Google
                    </p>
                    <p className="text-xs text-muted-foreground">
                      &ldquo;Hands down the best gym in Sheikhpura.&rdquo;
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Card 2 — transformations */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, delay: 0.7, ease: "easeOut" }}
              className="absolute left-0 top-44 w-[280px]"
              style={{ animationDelay: "1.4s" }}
            >
              <div className="glass-strong rounded-3xl p-5 shadow-glass animate-float">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-neon-red/20 text-neon-red shadow-neon-soft">
                    <Trophy className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-display text-2xl text-white">250+</p>
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">
                      Transformations
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Card 3 — limited offer */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.9, ease: "easeOut" }}
              className="absolute right-6 top-72 w-[300px]"
            >
              <div className="relative overflow-hidden rounded-3xl border border-neon-red/40 bg-gradient-to-br from-neon-red/20 via-black/80 to-black p-5 shadow-neon backdrop-blur-xl">
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-neon-red text-white shadow-neon">
                    <Zap className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-neon-red">
                      Limited offer
                    </p>
                    <p className="mt-1 font-display text-xl uppercase leading-tight text-white">
                      Save 25% This Month
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      First 50 members only. Lock your slot today.
                    </p>
                  </div>
                </div>
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-neon-red/40 blur-3xl"
                />
              </div>
            </motion.div>

            {/* Card 4 — trainers */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 1.1, ease: "easeOut" }}
              className="absolute bottom-0 left-2 w-[250px]"
            >
              <div className="glass-strong rounded-3xl p-5 shadow-glass animate-float" style={{ animationDelay: "0.8s" }}>
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-400/20 text-emerald-300">
                    <Users className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-display text-2xl text-white">8</p>
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">
                      Elite Coaches
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Stats strip */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.9 }}
        className="container relative pb-12"
      >
        <div className="glass overflow-hidden rounded-3xl">
          <div className="grid grid-cols-2 divide-x divide-white/10 sm:grid-cols-4">
            {heroStats.map((s) => (
              <div
                key={s.label}
                className="flex flex-col items-center gap-1 px-4 py-6"
              >
                <span className="font-display text-3xl text-white md:text-5xl">
                  <AnimatedCounter
                    to={s.value}
                    suffix={s.suffix}
                    decimals={s.decimals ?? 0}
                  />
                </span>
                <span className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-3 left-1/2 -translate-x-1/2 text-muted-foreground"
        aria-hidden
      >
        <ChevronDown className="h-5 w-5" />
      </motion.div>
    </section>
  );
}
