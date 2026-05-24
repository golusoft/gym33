"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type Props = {
  kicker?: string;
  title: string | React.ReactNode;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  kicker,
  title,
  subtitle,
  align = "center",
  className,
}: Props) {
  return (
    <div
      className={cn(
        "flex w-full flex-col gap-4",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className
      )}
    >
      {kicker ? (
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="kicker"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-neon-red shadow-[0_0_10px_rgba(255,45,45,0.9)]" />
          {kicker}
        </motion.span>
      ) : null}

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}
        className="font-display text-4xl uppercase leading-[0.95] tracking-tight md:text-6xl lg:text-7xl"
      >
        {title}
      </motion.h2>

      {subtitle ? (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className={cn(
            "max-w-2xl text-base text-muted-foreground md:text-lg",
            align === "center" ? "mx-auto" : ""
          )}
        >
          {subtitle}
        </motion.p>
      ) : null}
    </div>
  );
}
