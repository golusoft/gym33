"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Activity, Scale } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const categories = [
  { label: "Underweight", min: 0, max: 18.5, color: "#60a5fa", advice: "Focus on calorie surplus + strength training to build healthy muscle." },
  { label: "Healthy", min: 18.5, max: 25, color: "#10b981", advice: "Lock it in! Maintain with consistent training and balanced nutrition." },
  { label: "Overweight", min: 25, max: 30, color: "#f5c542", advice: "A 12-week fat-loss program can shed 5–8 kg sustainably." },
  { label: "Obese", min: 30, max: 100, color: "#ff2d2d", advice: "Coached fat-loss is essential. Talk to us — we'll build a safe path." },
];

export function BMICalculator() {
  const [height, setHeight] = useState("170");
  const [weight, setWeight] = useState("70");

  const bmi = useMemo(() => {
    const h = parseFloat(height) / 100;
    const w = parseFloat(weight);
    if (!h || !w || h <= 0 || w <= 0) return null;
    return w / (h * h);
  }, [height, weight]);

  const category = useMemo(() => {
    if (bmi == null) return null;
    return categories.find((c) => bmi >= c.min && bmi < c.max) ?? null;
  }, [bmi]);

  // Position on visual scale (clamped)
  const pct = bmi == null ? 0 : Math.min(100, Math.max(0, ((bmi - 12) / 28) * 100));

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      {/* Inputs */}
      <div className="glass-strong rounded-3xl p-7">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-neon-red/40 bg-neon-red/10 text-neon-red">
            <Scale className="h-5 w-5" />
          </span>
          <div>
            <h3 className="font-display text-xl uppercase tracking-wider text-white">
              BMI Calculator
            </h3>
            <p className="text-xs text-muted-foreground">
              Body Mass Index — quick health check
            </p>
          </div>
        </div>

        <div className="mt-7 grid gap-5">
          <div className="flex flex-col gap-2">
            <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Height (cm)
            </label>
            <Input
              type="number"
              min="100"
              max="250"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
            />
            <input
              type="range"
              min="120"
              max="220"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              className="accent-neon-red"
              aria-label="Height in centimetres"
            />
          </div>

          <div className="flex flex-col gap-2">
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
              aria-label="Weight in kilograms"
            />
          </div>
        </div>
      </div>

      {/* Result */}
      <div className="glass-strong relative overflow-hidden rounded-3xl p-7">
        <div
          aria-hidden
          className="absolute -top-20 right-0 h-60 w-60 rounded-full bg-neon-red/30 blur-3xl"
        />
        <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
          Your BMI
        </p>
        <motion.p
          key={bmi?.toFixed(1)}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-2 font-display text-7xl text-gradient-fire"
        >
          {bmi == null ? "—" : bmi.toFixed(1)}
        </motion.p>

        {category ? (
          <p
            className="mt-2 text-sm font-semibold uppercase tracking-wider"
            style={{ color: category.color }}
          >
            <Activity className="mr-1 inline h-4 w-4" />
            {category.label}
          </p>
        ) : null}

        {/* Scale */}
        <div className="relative mt-8 h-3 w-full overflow-hidden rounded-full">
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, #60a5fa 0%, #10b981 25%, #f5c542 60%, #ff2d2d 100%)",
            }}
          />
          <motion.div
            className="absolute top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-black shadow-neon"
            animate={{ left: `${pct}%` }}
            transition={{ type: "spring", stiffness: 220, damping: 22 }}
          />
        </div>
        <div className="mt-2 flex justify-between text-[10px] uppercase tracking-widest text-muted-foreground">
          <span>12</span>
          <span>18.5</span>
          <span>25</span>
          <span>30</span>
          <span>40</span>
        </div>

        {/* Advice */}
        {category ? (
          <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm text-white/85">
            {category.advice}
          </div>
        ) : null}

        <Button asChild size="lg" className="mt-6 w-full">
          <a href="/membership">Build Your Plan</a>
        </Button>
      </div>
    </div>
  );
}
