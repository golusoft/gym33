import type { Metadata } from "next";
import Link from "next/link";
import {
  Calculator,
  Droplets,
  Dumbbell,
  Flame,
  Scale,
  Target,
} from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { BMICalculator } from "@/components/tools/bmi-calculator";
import { WaterCalculator } from "@/components/tools/water-calculator";
import { CalorieCalculator } from "@/components/tools/calorie-calculator";
import { WorkoutPlanner } from "@/components/tools/workout-planner";

export const metadata: Metadata = {
  title: "Free Fitness Tools — BMI, Calorie & Workout Planner",
  description:
    "Free interactive fitness tools by THE FITNESS ZONE Sheikhpura. Calculate your BMI, daily water intake, calorie target, and generate a personalised workout plan.",
};

const tools = [
  {
    id: "bmi",
    label: "BMI",
    icon: Scale,
    title: "Body Mass Index",
    desc: "Quick body composition check.",
  },
  {
    id: "water",
    label: "Water",
    icon: Droplets,
    title: "Hydration target",
    desc: "Daily water intake by weight + activity.",
  },
  {
    id: "calorie",
    label: "Calories",
    icon: Flame,
    title: "Calorie & macros",
    desc: "Mifflin–St Jeor TDEE + macro split.",
  },
  {
    id: "workout",
    label: "Workout",
    icon: Dumbbell,
    title: "Workout planner",
    desc: "Build a weekly split by goal.",
  },
];

export default function ToolsPage() {
  return (
    <>
      <PageHero
        kicker="Free Fitness Tools"
        title="Crunch The"
        highlight="Numbers."
        subtitle="BMI, hydration, daily calories, weekly workout split — fast, accurate and 100% free."
        image="https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=2000&q=80"
      />

      {/* Tools picker overview */}
      <section className="py-12 md:py-20">
        <div className="container">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {tools.map((t, i) => (
              <Reveal key={t.id} delay={i * 0.05}>
                <a
                  href={`#${t.id}`}
                  className="group glass glow-on-hover flex flex-col gap-3 rounded-3xl p-6"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-neon-red/40 bg-neon-red/10 text-neon-red shadow-neon-soft transition-all group-hover:bg-neon-red group-hover:text-white">
                    <t.icon className="h-5 w-5" />
                  </span>
                  <h3 className="font-display text-lg uppercase tracking-wider text-white">
                    {t.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{t.desc}</p>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Tabs with all 4 tools */}
      <section className="pb-16 md:pb-24">
        <div className="container" id="bmi">
          <SectionHeading
            kicker="Interactive Tools"
            title={
              <>
                Pick A{" "}
                <span className="text-gradient-fire">Calculator.</span>
              </>
            }
          />
          <Reveal>
            <Tabs defaultValue="bmi" className="mt-12">
              <div className="flex justify-center">
                <TabsList>
                  {tools.map((t) => (
                    <TabsTrigger key={t.id} value={t.id}>
                      <t.icon className="mr-1.5 h-3.5 w-3.5" />
                      {t.label}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </div>

              <TabsContent value="bmi">
                <BMICalculator />
              </TabsContent>
              <TabsContent value="water">
                <WaterCalculator />
              </TabsContent>
              <TabsContent value="calorie">
                <CalorieCalculator />
              </TabsContent>
              <TabsContent value="workout">
                <WorkoutPlanner />
              </TabsContent>
            </Tabs>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24">
        <div className="container">
          <Reveal>
            <div className="glass-strong relative overflow-hidden rounded-[2rem] p-10 md:p-14">
              <div
                aria-hidden
                className="absolute -top-20 right-0 h-72 w-72 rounded-full bg-neon-red/30 blur-3xl"
              />
              <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
                <div>
                  <span className="kicker">
                    <Target className="h-3 w-3" /> Next step
                  </span>
                  <h2 className="mt-5 font-display text-4xl uppercase leading-[0.95] tracking-tight text-white md:text-5xl">
                    Numbers don&apos;t move{" "}
                    <span className="text-gradient-fire">muscles.</span>{" "}
                    People do.
                  </h2>
                  <p className="mt-5 max-w-lg text-base text-muted-foreground">
                    Use the calculators as a roadmap — but use a coach to
                    actually walk it. Get a free assessment with us, and
                    we&apos;ll build a 12-week plan around your real life.
                  </p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Button asChild size="xl">
                      <Link href="/membership">Build My Plan</Link>
                    </Button>
                    <Button asChild size="xl" variant="ghost">
                      <Link href="/contact">Free Trial</Link>
                    </Button>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { icon: Calculator, label: "Science-backed" },
                    { icon: Target, label: "Goal-specific" },
                    { icon: Flame, label: "Real coaches" },
                    { icon: Dumbbell, label: "Real equipment" },
                  ].map((x) => (
                    <div
                      key={x.label}
                      className="glass flex items-center gap-3 rounded-2xl p-4"
                    >
                      <x.icon className="h-5 w-5 text-neon-red" />
                      <span className="text-sm font-semibold text-white">
                        {x.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
