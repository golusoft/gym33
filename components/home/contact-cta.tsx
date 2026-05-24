"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Phone, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { site, telLink, waLink } from "@/lib/site";

export function ContactCTA() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="relative overflow-hidden rounded-[2rem] border border-neon-red/30"
        >
          {/* Background image */}
          <div className="absolute inset-0">
            <Image
              src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=2000&q=80"
              alt="Train at THE FITNESS ZONE"
              fill
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/60" />
          </div>

          {/* Glows */}
          <div
            aria-hidden
            className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-neon-red/40 blur-3xl"
          />
          <div
            aria-hidden
            className="absolute -bottom-20 left-10 h-60 w-60 rounded-full bg-neon-red/30 blur-3xl"
          />

          <div className="relative grid gap-8 p-8 sm:p-12 md:p-16 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="kicker">
                <Sparkles className="h-3 w-3" /> Limited slots open
              </span>
              <h2 className="mt-5 font-display text-4xl uppercase leading-[0.95] tracking-tight text-white sm:text-5xl md:text-6xl">
                Your Strongest Self{" "}
                <span className="text-gradient-fire">Starts Today.</span>
              </h2>
              <p className="mt-5 max-w-lg text-base text-white/80">
                Book your free trial, walk into the most premium gym in
                Sheikhpura, and let us prove the difference. No pressure. Just
                results.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button asChild size="xl" className="animate-pulse-neon">
                  <Link href="/membership">
                    Join Now <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild size="xl" variant="ghost">
                  <a
                    href={waLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Free Trial
                  </a>
                </Button>
              </div>
            </div>

            <div className="grid gap-4">
              <a
                href={telLink}
                className="glass-strong flex items-center gap-4 rounded-2xl p-5 transition-all hover:border-neon-red/50"
                aria-label={`Call ${site.phone}`}
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-neon-red text-white shadow-neon">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
                    Call us
                  </p>
                  <p className="mt-0.5 font-display text-xl text-white">
                    {site.phone}
                  </p>
                </div>
              </a>

              <a
                href={site.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-strong flex items-center gap-4 rounded-2xl p-5 transition-all hover:border-neon-red/50"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-neon-red/15 text-neon-red shadow-neon-soft">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
                    Find us
                  </p>
                  <p className="mt-0.5 font-display text-xl leading-tight text-white">
                    Above SPICE HOTEL
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Sheikhpura, Bihar 811105
                  </p>
                </div>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
