"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Flame, Soup } from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type Gender = "male" | "female";
type Activity = "sedentary" | "light" | "moderate" | "active" | "very-active";
type Goal = "lose" | "maintain" | "gain";

const activityFactor: Record<Activity, number> = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  "very-active": 1.9,
};

const activityLabels: { v: Activity; l: string; d: string }[] = [
  { v: "sedentary", l: "Sedentary", d: "Little / no exercise" },
  { v: "light", l: "Light", d: "1–3 days / week" },
  { v: "moderate", l: "Moderate", d: "3–5 days / week" },
  { v: "active", l: "Active", d: "6–7 days / week" },
  { v: "very-active", l: "Athlete", d: "Twice daily" },
];

export function CalorieCalculator() {
  const [age, setAge] = useState("28");
  const [height, setHeight] = useState("170");
  const [weight, setWeight] = useState("70");
  const [gender, setGender] = useState<Gender>("male");
  const [activity, setActivity] = useState<Activity>("moderate");
  const [goal, setGoal] = useState<Goal>("maintain");

  const result = useMemo(() => {
    const a = parseFloat(age);
    const h = parseFloat(height);
    const w = parseFloat(weight);
    if (!a || !h || !w) return null;

    // Mifflin–St Jeor
    const bmr =
      gender === "male"
        ? 10 * w + 6.25 * h - 5 * a + 5
        : 10 * w + 6.25 * h - 5 * a - 161;
    const tdee = bmr * activityFactor[activity];
    const target =
      goal === "lose" ? tdee - 500 : goal === "gain" ? tdee + 400 : tdee;

    const protein = Math.round(w * (goal === "gain" ? 2.0 : 1.8));
    const fat = Math.round((target * 0.25) / 9);
    const carbs = Math.round((target - protein * 4 - fat * 9) / 4);

    return {
      bmr: Math.round(bmr),
      tdee: Math.round(tdee),
      target: Math.round(target),
      protein,
      fat,
      carbs,
    };
  }, [age, height, weight, gender, activity, goal]);

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      {/* Inputs */}
      <div className="glass-strong rounded-3xl p-7">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-neon-red/40 bg-neon-red/10 text-neon-red">
            <Flame className="h-5 w-5" />
          </span>
          <div>
            <h3 className="font-display text-xl uppercase tracking-wider text-white">
              Calorie Calculator
            </h3>
            <p className="text-xs text-muted-foreground">
              Mifflin–St Jeor formula · personalised macros
            </p>
          </div>
        </div>

        {/* Gender */}
        <div className="mt-7">
          <label className="mb-2 block text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Gender
          </label>
          <div className="grid grid-cols-2 gap-2">
            {(["male", "female"] as Gender[]).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGender(g)}
                className={cn(
                  "rounded-2xl border p-4 text-xs font-semibold uppercase tracking-wider transition-all",
                  gender === g
                    ? "border-neon-red/60 bg-neon-red/15 text-white shadow-neon-soft"
                    : "border-white/10 bg-white/[0.03] text-muted-foreground hover:border-white/20"
                )}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        {/* Numbers */}
        <div className="mt-5 grid grid-cols-3 gap-3">
          {[
            { label: "Age (yrs)", v: age, set: setAge, min: "10", max: "100" },
            {
              label: "Height (cm)",
              v: height,
              set: setHeight,
              min: "100",
              max: "250",
            },
            {
              label: "Weight (kg)",
              v: weight,
              set: setWeight,
              min: "20",
              max: "250",
            },
          ].map((f) => (
            <div key={f.label} className="flex flex-col gap-2">
              <label className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                {f.label}
              </label>
              <Input
                type="number"
                min={f.min}
                max={f.max}
                value={f.v}
                onChange={(e) => f.set(e.target.value)}
                className="px-3"
              />
            </div>
          ))}
        </div>

        {/* Activity */}
        <div className="mt-6">
          <label className="mb-2 block text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Activity level
          </label>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {activityLabels.map((opt) => (
              <button
                key={opt.v}
                type="button"
                onClick={() => setActivity(opt.v)}
                className={cn(
                  "rounded-2xl border px-3 py-3 text-left transition-all",
                  activity === opt.v
                    ? "border-neon-red/60 bg-neon-red/15 shadow-neon-soft"
                    : "border-white/10 bg-white/[0.03] hover:border-white/20"
                )}
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-white">
                  {opt.l}
                </p>
                <p className="text-[10px] text-muted-foreground">{opt.d}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Goal */}
        <div className="mt-6">
          <label className="mb-2 block text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Goal
          </label>
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                { v: "lose", l: "Lose fat" },
                { v: "maintain", l: "Maintain" },
                { v: "gain", l: "Build muscle" },
              ] as { v: Goal; l: string }[]
            ).map((opt) => (
              <button
                key={opt.v}
                type="button"
                onClick={() => setGoal(opt.v)}
                className={cn(
                  "rounded-2xl border p-3 text-xs font-semibold uppercase tracking-wider transition-all",
                  goal === opt.v
                    ? "border-neon-red/60 bg-neon-red/15 text-white shadow-neon-soft"
                    : "border-white/10 bg-white/[0.03] text-muted-foreground hover:border-white/20"
                )}
              >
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
          className="absolute -top-20 right-0 h-60 w-60 rounded-full bg-neon-red/30 blur-3xl"
        />
        <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
          Daily calorie target
        </p>
        <motion.p
          key={result?.target}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-2 flex items-end gap-2 font-display text-7xl text-gradient-fire"
        >
          {result?.target.toLocaleString() ?? "—"}
          <span className="pb-3 text-xl text-white/60">kcal</span>
        </motion.p>

        <div className="mt-3 flex flex-wrap gap-3 text-xs text-muted-foreground">
          <span>BMR: {result?.bmr ?? "—"} kcal</span>
          <span>·</span>
          <span>TDEE: {result?.tdee ?? "—"} kcal</span>
        </div>

        {/* Macros */}
        <div className="mt-8">
          <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            Daily macros
          </p>
          <div className="mt-3 grid grid-cols-3 gap-3">
            {[
              {
                label: "Protein",
                value: result?.protein,
                unit: "g",
                color: "from-rose-400 to-rose-600",
              },
              {
                label: "Carbs",
                value: result?.carbs,
                unit: "g",
                color: "from-amber-400 to-amber-600",
              },
              {
                label: "Fat",
                value: result?.fat,
                unit: "g",
                color: "from-cyan-400 to-cyan-600",
              },
            ].map((m) => (
              <div
                key={m.label}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
              >
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                  {m.label}
                </p>
                <p
                  className={cn(
                    "mt-1 bg-gradient-to-br bg-clip-text font-display text-3xl text-transparent",
                    m.color
                  )}
                >
                  {m.value ?? "—"}
                  <span className="text-base text-white/50">{m.unit}</span>
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm leading-relaxed text-white/85">
          <Soup className="mr-2 inline h-4 w-4 text-neon-red" />
          Want a custom diet plan that hits these macros with Indian food? Our
          coaches build it for you — book a free assessment.
        </div>
      </div>
    </div>
  );
}
