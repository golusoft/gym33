"use client";

import { motion } from "framer-motion";
import { Dumbbell } from "lucide-react";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black">
      <div className="relative flex flex-col items-center gap-6">
        {/* Pulsing red ring */}
        <div className="relative h-32 w-32">
          <motion.span
            className="absolute inset-0 rounded-full border-2 border-neon-red/30"
            animate={{ scale: [1, 1.6], opacity: [0.7, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut" }}
          />
          <motion.span
            className="absolute inset-0 rounded-full border-2 border-neon-red/40"
            animate={{ scale: [1, 1.4], opacity: [0.5, 0] }}
            transition={{
              duration: 1.6,
              repeat: Infinity,
              ease: "easeOut",
              delay: 0.4,
            }}
          />
          <motion.div
            className="absolute inset-3 flex items-center justify-center rounded-full border border-neon-red/60 bg-black shadow-neon"
            animate={{ rotate: 360 }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          >
            <Dumbbell className="h-9 w-9 text-neon-red" />
          </motion.div>
        </div>

        <div className="text-center">
          <p className="font-display text-3xl uppercase tracking-[0.4em] text-white">
            The Fitness Zone
          </p>
          <p className="mt-2 text-xs uppercase tracking-[0.4em] text-neon-red">
            Forging Champions
          </p>
        </div>
      </div>
    </div>
  );
}
