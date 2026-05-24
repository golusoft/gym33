"use client";

import Image from "next/image";
import { motion } from "framer-motion";

type Props = {
  kicker: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  image?: string;
};

export function PageHero({
  kicker,
  title,
  highlight,
  subtitle,
  image = "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=2000&q=80",
}: Props) {
  return (
    <section className="relative isolate overflow-hidden pb-24 pt-44 md:pb-32 md:pt-52">
      <div className="absolute inset-0 -z-20">
        <Image
          src={image}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-60"
        />
      </div>

      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-b from-black/80 via-black/85 to-black"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-grid mask-fade-b opacity-30"
      />
      <motion.div
        aria-hidden
        className="absolute right-[10%] top-[20%] -z-10 h-[420px] w-[420px] rounded-full bg-neon-red/20 blur-[140px]"
        animate={{ opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="kicker"
        >
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-neon-red shadow-[0_0_10px_rgba(255,45,45,0.9)]" />
          {kicker}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mt-6 max-w-4xl font-display text-5xl uppercase leading-[0.95] tracking-tight text-white sm:text-7xl md:text-8xl"
        >
          {title}{" "}
          {highlight ? (
            <span className="text-gradient-fire">{highlight}</span>
          ) : null}
        </motion.h1>

        {subtitle ? (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-6 max-w-2xl text-base text-white/75 md:text-lg"
          >
            {subtitle}
          </motion.p>
        ) : null}
      </div>
    </section>
  );
}
