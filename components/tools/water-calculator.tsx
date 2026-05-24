"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Droplets, Sun, Zap } from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type Activity = "low" | "medium" | "high";
type Climate = "normal" | "hot";

export function WaterCalculator() {
  const [weight, setWeight] = useState("70");
  const [activity, setActivity] = useState<Activity>("medium");
  const [climate, setClimate] = useState<Climate>("normal");

  const liters = useMemo(() => {
    const w = parseFloat(weight);
    if (!w || w <= 0) return 0;
    // base 35 ml/kg
    let factor = 35;
    if (activity === "medium") factor += 5;
    if (activity === "high") factor += 12;
    if (climate === "hot") factor += 5;
    return (w * factor) / 1000;
  }, [weight, activity, climate]);

  const glasses = Math.round(liters * 4); // 250 ml each
  const fillPct = Math.min(100, (liters / 5) * 100);

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      {/* Inputs */}
      <div className="glass-strong rounded-3xl p-7">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/40 bg-cyan-400/10 text-cyan-300">
            <Droplets className="h-5 w-5" />
          </span>
          <div>
            <h3 className="font-display text-xl uppercase tracking-wider text-white">
              Water Intake Calculator
            </h3>
            <p className="text-xs text-muted-foreground">
              Personalised hydration target
            </p>
          </div>
        </div>

        <div className="mt-7 flex flex-col gap-2">
          <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Weight (kg)
          </label>
          <Input
            type="number"
            min="20"
            max="250"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
          />
          <input
            type="range"
            min="30"
            max="200"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className="accent-neon-red"
          />
        </div>

        <div className="mt-6">
          <label className="mb-2 block text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Activity level
          </label>
          <div className="grid grid-cols-3 gap-2">
            {([
              { v: "low", l: "Sedentary", icon: Droplets },
              { v: "medium", l: "Active", icon: Zap },
              { v: "high", l: "Athlete", icon: Zap },
            ] as { v: Activity; l: string; icon: typeof Droplets }[]).map((opt) => (
              <button
                key={opt.v}
                type="button"
                onClick={() => setActivity(opt.v)}
                className={cn(
                  "flex flex-col items-center gap-1.5 rounded-2xl border p-4 text-xs font-semibold uppercase tracking-wider transition-all",
                  activity === opt.v
                    ? "border-neon-red/60 bg-neon-red/15 text-white shadow-neon-soft"
                    : "border-white/10 bg-white/[0.03] text-muted-foreground hover:border-white/20"
                )}
              >
                <opt.icon className="h-4 w-4" />
                {opt.l}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6">
          <label className="mb-2 block text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Climate
          </label>
          <div className="grid grid-cols-2 gap-2">
            {([
              { v: "normal", l: "Normal", icon: Droplets },
              { v: "hot", l: "Hot / Humid", icon: Sun },
            ] as { v: Climate; l: string; icon: typeof Droplets }[]).map((opt) => (
              <button
                key={opt.v}
                type="button"
                onClick={() => setClimate(opt.v)}
                className={cn(
                  "flex items-center justify-center gap-2 rounded-2xl border p-4 text-xs font-semibold uppercase tracking-wider transition-all",
                  climate === opt.v
                    ? "border-neon-red/60 bg-neon-red/15 text-white shadow-neon-soft"
                    : "border-white/10 bg-white/[0.03] text-muted-foreground hover:border-white/20"
                )}
              >
                <opt.icon className="h-4 w-4" />
                {opt.l}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Result */}
      <div className="glass-strong relative overflow-hidden rounded-3xl p-7">
        <div
          aria-hidden
          className="absolute -top-20 right-0 h-60 w-60 rounded-full bg-cyan-400/20 blur-3xl"
        />
        <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
          Daily target
        </p>
        <motion.p
          key={liters.toFixed(2)}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-2 flex items-end gap-2 font-display text-7xl text-white"
        >
          {liters.toFixed(1)}
          <span className="pb-3 text-xl text-cyan-300">L</span>
        </motion.p>
        <p className="mt-1 text-sm text-muted-foreground">
          ≈ {glasses} glasses of water (250 ml each)
        </p>

        {/* Bottle visual */}
        <div className="mt-8 flex items-end gap-6">
          <div className="relative h-48 w-24 overflow-hidden rounded-3xl border border-white/15 bg-white/[0.04]">
            <motion.div
              className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-cyan-500 via-cyan-400 to-cyan-300"
              animate={{ height: `${fillPct}%` }}
              transition={{ type: "spring", stiffness: 80, damping: 15 }}
            />
            <div className="absolute inset-x-0 top-3 flex justify-center">
              <div className="h-2 w-10 rounded-full bg-white/30" />
            </div>
          </div>
          <ul className="space-y-2 text-sm text-white/85">
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
              Morning: 1 glass on waking up
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
              Pre-workout: 1–2 glasses
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
              Spread the rest evenly
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
              Add electrolytes after heavy sweat
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
