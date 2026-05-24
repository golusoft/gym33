"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, Instagram, MessageCircle, Play } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { site } from "@/lib/site";

const reels = [
  {
    img: "https://images.unsplash.com/photo-1599058917765-a780eda07a3e?auto=format&fit=crop&w=800&q=80",
    likes: "2.4k",
    comments: "180",
    caption: "5 AM grind. No excuses.",
  },
  {
    img: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=800&q=80",
    likes: "1.8k",
    comments: "92",
    caption: "Rahul's 16 kg journey.",
  },
  {
    img: "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=800&q=80",
    likes: "3.1k",
    comments: "240",
    caption: "Functional Friday energy.",
  },
  {
    img: "https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=800&q=80",
    likes: "2.2k",
    comments: "156",
    caption: "Women's strength session.",
  },
  {
    img: "https://images.unsplash.com/photo-1538805060514-97d9cc17730c?auto=format&fit=crop&w=800&q=80",
    likes: "1.9k",
    comments: "88",
    caption: "Cardio queens 🔥",
  },
  {
    img: "https://images.unsplash.com/photo-1546483875-ad9014c88eba?auto=format&fit=crop&w=800&q=80",
    likes: "2.7k",
    comments: "312",
    caption: "When the squad squats.",
  },
];

export function InstagramReels() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="container">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            kicker="@thefitnesszone"
            title={
              <>
                Live The{" "}
                <span className="text-gradient-fire">Fitness Zone</span>{" "}
                Lifestyle.
              </>
            }
            subtitle="Daily energy, raw transformations, and behind-the-scenes — straight from the floor."
            align="left"
          />
          <Link
            href={site.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-md transition-all hover:border-neon-red/50 hover:shadow-neon-soft"
          >
            <Instagram className="h-4 w-4" /> Follow on Instagram
          </Link>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          {reels.map((r, i) => (
            <motion.a
              key={i}
              href={site.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="group relative aspect-[9/14] overflow-hidden rounded-2xl border border-white/10 bg-black"
            >
              <Image
                src={r.img}
                alt={r.caption}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent"
              />

              {/* Play */}
              <span className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/60 backdrop-blur-md">
                <Play className="h-3 w-3 fill-white text-white" />
              </span>

              {/* Hover overlay */}
              <div className="absolute inset-0 flex items-end justify-between gap-2 p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <p className="line-clamp-2 text-[11px] font-semibold leading-tight text-white">
                  {r.caption}
                </p>
                <div className="flex shrink-0 flex-col items-end gap-1 text-[10px] font-bold text-white">
                  <span className="flex items-center gap-1">
                    <Heart className="h-3 w-3 fill-white" /> {r.likes}
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageCircle className="h-3 w-3 fill-white" />{" "}
                    {r.comments}
                  </span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
