"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Activity, Dumbbell, HeartPulse, Sparkles } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}
import { SectionHeading } from "@/components/shared/section-heading";

const zones = [
  {
    icon: Dumbbell,
    title: "Strength Zone",
    desc: "Free weights, racks, and platforms for serious lifters.",
    image:
      "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1400&q=80",
  },
  {
    icon: HeartPulse,
    title: "Cardio Floor",
    desc: "Treadmills, ellipticals & bikes — climate-controlled.",
    image:
      "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=1400&q=80",
  },
  {
    icon: Activity,
    title: "Functional Area",
    desc: "TRX, kettlebells, sleds & turf for explosive workouts.",
    image:
      "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=1400&q=80",
  },
  {
    icon: Sparkles,
    title: "Women's Zone",
    desc: "Private, focused space designed for women.",
    image:
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1400&q=80",
  },
];

export function GymEnvironment() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".env-card",
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-24 md:py-32">
      <div className="container">
        <SectionHeading
          kicker="The Environment"
          title={
            <>
              Step Into A{" "}
              <span className="text-gradient-fire">Different World.</span>
            </>
          }
          subtitle="Four dedicated zones. Zero distractions. A space engineered to make every rep count."
        />

        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {zones.map((z, i) => (
            <motion.article
              key={z.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="env-card group relative overflow-hidden rounded-3xl border border-white/10 bg-black"
            >
              <div className="relative aspect-[3/4]">
                <Image
                  src={z.image}
                  alt={z.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform [transition-duration:1500ms] group-hover:scale-110"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-tr from-neon-red/0 to-transparent transition-all duration-500 group-hover:from-neon-red/30"
                />

                <div className="absolute inset-x-0 bottom-0 p-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-neon-red/40 bg-black/60 text-neon-red backdrop-blur-md">
                    <z.icon className="h-4 w-4" />
                  </div>
                  <h3 className="mt-3 font-display text-lg uppercase tracking-wider text-white">
                    {z.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-white/70">
                    {z.desc}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
