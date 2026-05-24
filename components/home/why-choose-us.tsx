"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/shared/section-heading";
import { whyUs } from "@/lib/data";

export function WhyChooseUs() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="container">
        <SectionHeading
          kicker="Why Choose Us"
          title={
            <>
              Built Different.{" "}
              <span className="text-gradient-fire">Built To Last.</span>
            </>
          }
          subtitle="Six pillars that turn ordinary members into extraordinary athletes — every single month."
        />

        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {whyUs.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.06 }}
              className="group relative"
            >
              <div className="glass glow-on-hover relative h-full overflow-hidden rounded-3xl p-7">
                {/* Hover red glow */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-neon-red/0 blur-2xl transition-all duration-500 group-hover:bg-neon-red/30"
                />
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-neon-red/30 bg-neon-red/10 text-neon-red shadow-neon-soft transition-all group-hover:bg-neon-red group-hover:text-white">
                  <item.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-xl uppercase tracking-wider text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
