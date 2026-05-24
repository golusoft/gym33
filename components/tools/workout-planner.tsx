"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { CalendarDays, Dumbbell, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Goal = "fat-loss" | "muscle-gain" | "strength" | "general";
type Days = 3 | 4 | 5 | 6;
type Level = "beginner" | "intermediate" | "advanced";

type DayPlan = {
  day: string;
  focus: string;
  exercises: { name: string; sets: string }[];
};

function buildPlan(goal: Goal, days: Days, level: Level): DayPlan[] {
  const reps = level === "advanced" ? "5–8" : level === "intermediate" ? "8–12" : "12–15";
  const sets = level === "advanced" ? "5" : level === "intermediate" ? "4" : "3";

  const cardio = goal === "fat-loss" ? "20 min HIIT (15s on / 45s off)" : "10 min easy treadmill";

  const splits: Record<Days, { focus: string; exercises: string[] }[]> = {
    3: [
      { focus: "Full Body A", exercises: ["Squat", "Bench Press", "Bent-Over Row", "Plank", cardio] },
      { focus: "Full Body B", exercises: ["Deadlift", "Overhead Press", "Pull-ups (assisted)", "Hanging Leg Raise", cardio] },
      { focus: "Full Body C", exercises: ["Front Squat", "Incline DB Press", "Cable Row", "Russian Twist", cardio] },
    ],
    4: [
      { focus: "Upper Body", exercises: ["Bench Press", "Bent-Over Row", "Overhead Press", "Bicep Curl", "Tricep Pushdown"] },
      { focus: "Lower Body", exercises: ["Back Squat", "Romanian Deadlift", "Leg Press", "Calf Raise", "Plank"] },
      { focus: "Push", exercises: ["Incline DB Press", "Shoulder Press", "Lateral Raise", "Tricep Dip", cardio] },
      { focus: "Pull", exercises: ["Deadlift", "Pull-ups", "Cable Row", "Face Pull", "Hammer Curl"] },
    ],
    5: [
      { focus: "Chest + Triceps", exercises: ["Bench Press", "Incline DB Press", "Cable Fly", "Tricep Pushdown", "Overhead Tricep Ext."] },
      { focus: "Back + Biceps", exercises: ["Deadlift", "Pull-ups", "Cable Row", "Bicep Curl", "Hammer Curl"] },
      { focus: "Legs", exercises: ["Back Squat", "Romanian Deadlift", "Leg Press", "Walking Lunge", "Calf Raise"] },
      { focus: "Shoulders + Core", exercises: ["Overhead Press", "Lateral Raise", "Rear Delt Fly", "Plank", "Hanging Leg Raise"] },
      { focus: "Conditioning", exercises: [cardio, "Kettlebell Swing", "Battle Ropes", "Sled Push", "Stretching"] },
    ],
    6: [
      { focus: "Push (Heavy)", exercises: ["Bench Press", "Overhead Press", "Incline DB Press", "Tricep Dip"] },
      { focus: "Pull (Heavy)", exercises: ["Deadlift", "Pull-ups", "Barbell Row", "Bicep Curl"] },
      { focus: "Legs (Heavy)", exercises: ["Back Squat", "Romanian Deadlift", "Walking Lunge", "Calf Raise"] },
      { focus: "Push (Volume)", exercises: ["Incline Bench", "DB Shoulder Press", "Cable Fly", "Tricep Pushdown"] },
      { focus: "Pull (Volume)", exercises: ["Cable Row", "Lat Pulldown", "Face Pull", "Hammer Curl"] },
      { focus: "Legs + Core", exercises: ["Front Squat", "Leg Press", "Leg Curl", "Plank", "Hanging Leg Raise"] },
    ],
  };

  const dayNames = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];

  return splits[days].map((s, i) => ({
    day: dayNames[i],
    focus: s.focus,
    exercises: s.exercises.map((e) => ({
      name: e,
      sets: e.includes("min") || e.includes("Stretch") ? "—" : `${sets} × ${reps}`,
    })),
  }));
}

export function WorkoutPlanner() {
  const [goal, setGoal] = useState<Goal>("muscle-gain");
  const [days, setDays] = useState<Days>(4);
  const [level, setLevel] = useState<Level>("intermediate");
  const [plan, setPlan] = useState<DayPlan[] | null>(null);

  const generated = useMemo(
    () => buildPlan(goal, days, level),
    [goal, days, level]
  );

  return (
    <div className="space-y-8">
      {/* Setup */}
      <div className="glass-strong rounded-3xl p-7">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-neon-red/40 bg-neon-red/10 text-neon-red">
            <Dumbbell className="h-5 w-5" />
          </span>
          <div>
            <h3 className="font-display text-xl uppercase tracking-wider text-white">
              Workout Planner
            </h3>
            <p className="text-xs text-muted-foreground">
              Build a science-backed weekly split in 10 seconds
            </p>
          </div>
        </div>

        <div className="mt-7 grid gap-6 md:grid-cols-3">
          {/* Goal */}
          <div>
            <p className="mb-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Goal
            </p>
            <div className="grid gap-2">
              {(
                [
                  { v: "fat-loss", l: "Fat Loss" },
                  { v: "muscle-gain", l: "Muscle Gain" },
                  { v: "strength", l: "Strength" },
                  { v: "general", l: "General Fitness" },
                ] as { v: Goal; l: string }[]
              ).map((opt) => (
                <button
                  key={opt.v}
                  type="button"
                  onClick={() => setGoal(opt.v)}
                  className={cn(
                    "rounded-2xl border p-3 text-left text-sm font-semibold uppercase tracking-wider transition-all",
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

          {/* Days */}
          <div>
            <p className="mb-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Days / week
            </p>
            <div className="grid grid-cols-4 gap-2">
              {([3, 4, 5, 6] as Days[]).map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDays(d)}
                  className={cn(
                    "rounded-2xl border p-3 font-display text-2xl transition-all",
                    days === d
                      ? "border-neon-red/60 bg-neon-red/15 text-white shadow-neon-soft"
                      : "border-white/10 bg-white/[0.03] text-muted-foreground hover:border-white/20"
                  )}
                >
                  {d}
                </button>
              ))}
            </div>

            <p className="mb-2 mt-6 text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Experience
            </p>
            <div className="grid gap-2">
              {(["beginner", "intermediate", "advanced"] as Level[]).map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setLevel(l)}
                  className={cn(
                    "rounded-2xl border p-3 text-sm font-semibold uppercase tracking-wider transition-all",
                    level === l
                      ? "border-neon-red/60 bg-neon-red/15 text-white shadow-neon-soft"
                      : "border-white/10 bg-white/[0.03] text-muted-foreground hover:border-white/20"
                  )}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="flex flex-col justify-end">
            <Button
              size="xl"
              onClick={() => setPlan(generated)}
              className="w-full"
            >
              <Sparkles className="h-4 w-4" /> Generate Plan
            </Button>
            <p className="mt-3 text-center text-[11px] text-muted-foreground">
              Updates instantly when you change inputs
            </p>
          </div>
        </div>
      </div>

      {/* Plan output */}
      <motion.div
        key={`${goal}-${days}-${level}`}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="grid gap-4 md:grid-cols-2 lg:grid-cols-3"
      >
        {(plan ?? generated).map((d, i) => (
          <motion.div
            key={d.day + i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04, duration: 0.4 }}
            className="glass relative overflow-hidden rounded-3xl p-6"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-neon-red">
                <CalendarDays className="h-3.5 w-3.5" />
                {d.day}
              </div>
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[10px] uppercase tracking-wider text-white/80">
                Day {i + 1}
              </span>
            </div>
            <h4 className="mt-3 font-display text-2xl uppercase tracking-wider text-white">
              {d.focus}
            </h4>
            <ul className="mt-4 space-y-2">
              {d.exercises.map((ex) => (
                <li
                  key={ex.name}
                  className="flex items-center justify-between gap-3 border-b border-white/5 py-2 text-sm last:border-0"
                >
                  <span className="text-white/85">{ex.name}</span>
                  <span className="shrink-0 font-semibold text-neon-red">
                    {ex.sets}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </motion.div>

      <div className="rounded-3xl border border-neon-red/30 bg-neon-red/5 p-5 text-sm text-white/85">
        <Sparkles className="mr-2 inline h-4 w-4 text-neon-red" />
        This is a starting template. Our coaches personalise it further based
        on your assessment, injuries, schedule and equipment access — book a
        free trial to get your real plan.
      </div>
    </div>
  );
}
