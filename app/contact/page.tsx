"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Calendar,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
  Sparkles,
} from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { site, telLink, waLink } from "@/lib/site";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = fd.get("name");
    const phone = fd.get("phone");
    const goal = fd.get("goal");
    const message = fd.get("message");
    const text = `Hi! I'd like to enquire about THE FITNESS ZONE.%0A%0AName: ${name}%0APhone: ${phone}%0AGoal: ${goal}%0AMessage: ${message}`;
    window.open(`https://wa.me/${site.whatsapp}?text=${text}`, "_blank");
    setSubmitted(true);
  };

  return (
    <>
      <PageHero
        kicker="Get In Touch"
        title="Let's Build"
        highlight="Your Best Self."
        subtitle="Walk in. Call. WhatsApp. Whichever way you reach out, we'll respond within minutes during operating hours."
        image="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=2000&q=80"
      />

      <section className="py-16 md:py-24">
        <div className="container grid gap-8 lg:grid-cols-12">
          {/* Form */}
          <div className="lg:col-span-7">
            <Reveal>
              <div className="glass-strong rounded-3xl p-7 md:p-10">
                <span className="kicker">
                  <Sparkles className="h-3 w-3" /> Free trial inquiry
                </span>
                <h2 className="mt-5 font-display text-3xl uppercase leading-tight tracking-wider text-white md:text-4xl">
                  Tell us about{" "}
                  <span className="text-gradient-fire">your goal.</span>
                </h2>
                <p className="mt-3 text-sm text-muted-foreground">
                  Drop a few details — we&apos;ll WhatsApp you a personalised
                  plan & free-trial slot. Takes 30 seconds.
                </p>

                <form onSubmit={onSubmit} className="mt-8 grid gap-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="flex flex-col gap-2">
                      <label
                        htmlFor="name"
                        className="text-xs uppercase tracking-[0.2em] text-muted-foreground"
                      >
                        Full name
                      </label>
                      <Input
                        id="name"
                        name="name"
                        required
                        placeholder="Your name"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label
                        htmlFor="phone"
                        className="text-xs uppercase tracking-[0.2em] text-muted-foreground"
                      >
                        Phone
                      </label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        placeholder="+91 ..."
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="goal"
                      className="text-xs uppercase tracking-[0.2em] text-muted-foreground"
                    >
                      Primary goal
                    </label>
                    <select
                      id="goal"
                      name="goal"
                      defaultValue="weight-loss"
                      className="flex h-12 w-full rounded-full border border-white/10 bg-white/[0.04] px-5 py-2 text-sm text-white transition-all focus:border-neon-red/60 focus:outline-none focus:ring-2 focus:ring-neon-red/30"
                    >
                      <option value="weight-loss">Weight loss</option>
                      <option value="muscle-gain">Muscle gain</option>
                      <option value="strength">Strength training</option>
                      <option value="womens-fitness">Women&apos;s fitness</option>
                      <option value="general">General fitness</option>
                      <option value="personal-training">Personal training</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="message"
                      className="text-xs uppercase tracking-[0.2em] text-muted-foreground"
                    >
                      Message
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder="Tell us about your fitness journey so far..."
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <Button type="submit" size="lg">
                      <Send className="h-4 w-4" /> Send via WhatsApp
                    </Button>
                    <Button asChild size="lg" variant="ghost">
                      <a href={telLink}>
                        <Phone className="h-4 w-4" /> Call instead
                      </a>
                    </Button>
                  </div>

                  {submitted ? (
                    <p className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-sm text-emerald-300">
                      Opening WhatsApp now... If it didn&apos;t open,{" "}
                      <a
                        href={waLink()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline"
                      >
                        click here
                      </a>
                      .
                    </p>
                  ) : null}
                </form>
              </div>
            </Reveal>
          </div>

          {/* Side info */}
          <div className="space-y-4 lg:col-span-5">
            <Reveal>
              <a
                href={telLink}
                className="glass-strong flex items-center gap-4 rounded-3xl p-6 transition-all hover:border-neon-red/50"
                aria-label={`Call ${site.phone}`}
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-neon-red text-white shadow-neon">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
                    Click to call
                  </p>
                  <p className="font-display text-xl text-white">
                    {site.phone}
                  </p>
                </div>
              </a>
            </Reveal>

            <Reveal delay={0.05}>
              <a
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-strong flex items-center gap-4 rounded-3xl p-6 transition-all hover:border-emerald-500/50"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-500 text-white shadow-[0_0_24px_rgba(16,185,129,0.5)]">
                  <MessageCircle className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
                    Quick chat
                  </p>
                  <p className="font-display text-xl text-white">
                    WhatsApp Now
                  </p>
                </div>
              </a>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="glass-strong rounded-3xl p-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-neon-red/15 text-neon-red">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <p className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
                    Visit us
                  </p>
                </div>
                <p className="mt-3 font-display text-lg leading-tight text-white">
                  {site.address.line1}
                </p>
                <p className="text-sm text-muted-foreground">
                  {site.address.city}, {site.address.state} — {site.address.pin}
                </p>
                <a
                  href={site.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-neon-red hover:underline"
                >
                  <Navigation className="h-4 w-4" /> Get directions
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="glass-strong rounded-3xl p-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-neon-red/15 text-neon-red">
                    <Clock className="h-4 w-4" />
                  </span>
                  <p className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
                    Operating hours
                  </p>
                </div>
                <ul className="mt-3 space-y-1 text-sm text-white/85">
                  <li className="flex justify-between gap-4">
                    <span>Monday – Friday</span>
                    <span className="text-muted-foreground">
                      {site.hours.weekdays}
                    </span>
                  </li>
                  <li className="flex justify-between gap-4">
                    <span>Saturday – Sunday</span>
                    <span className="text-muted-foreground">
                      {site.hours.weekends}
                    </span>
                  </li>
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="py-16 md:py-24">
        <div className="container">
          <SectionHeading
            kicker="Find Us"
            title={
              <>
                Sheikhpura,{" "}
                <span className="text-gradient-fire">Right Here.</span>
              </>
            }
            subtitle="Located above SPICE HOTEL — easy parking, central location, can't miss the signage."
          />

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="relative mt-12 overflow-hidden rounded-3xl border border-white/10"
          >
            <div className="aspect-[16/10] w-full md:aspect-[21/9]">
              <iframe
                title="THE FITNESS ZONE map"
                src={site.mapsEmbed}
                className="h-full w-full border-0 grayscale-[0.3] contrast-110"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>

            {/* Floating direction CTA */}
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-6 left-6 inline-flex items-center gap-2 rounded-full border border-neon-red/40 bg-black/80 px-5 py-3 text-sm font-semibold text-white backdrop-blur-md transition-all hover:bg-neon-red hover:shadow-neon"
            >
              <Navigation className="h-4 w-4" /> Open in Google Maps
            </a>
          </motion.div>
        </div>
      </section>

      {/* Calendar / Email row */}
      <section className="pb-24">
        <div className="container grid gap-4 md:grid-cols-2">
          <Reveal>
            <div className="glass flex items-center gap-4 rounded-2xl p-5">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-neon-red/15 text-neon-red">
                <Calendar className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-white">
                  Free 1-day Trial
                </p>
                <p className="text-xs text-muted-foreground">
                  Walk in any time during operating hours.
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="glass flex items-center gap-4 rounded-2xl p-5">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-neon-red/15 text-neon-red">
                <Mail className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-white">
                  Email queries
                </p>
                <p className="text-xs text-muted-foreground">
                  Quickest reply via WhatsApp or call.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
