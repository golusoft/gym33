import type { Metadata } from "next";
import Link from "next/link";
import { Quote, TrendingDown, TrendingUp, Trophy } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { BeforeAfterSlider } from "@/components/transformations/before-after-slider";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

export const metadata: Metadata = {
  title: "Transformations — Real Results From Real Members",
  description:
    "Documented before/after fat loss and muscle building transformations from members of THE FITNESS ZONE, Sheikhpura.",
};

const stories = [
  {
    name: "Rahul Sharma",
    program: "12-Week Fat Loss",
    type: "weight-loss",
    before: 92,
    after: 76,
    metric: "kg",
    duration: "12 weeks",
    quote:
      "I never imagined I could feel this confident. My team noticed within 4 weeks. Forever grateful to Coach Aman.",
    beforeImg:
      "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=900&q=80",
    afterImg:
      "https://images.unsplash.com/photo-1599058917765-a780eda07a3e?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Anjali Pandey",
    program: "16-Week Toning",
    type: "weight-loss",
    before: 68,
    after: 58,
    metric: "kg",
    duration: "16 weeks",
    quote:
      "From hiding in oversized clothes to glowing on my wedding day. Priya ma'am changed my life.",
    beforeImg:
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=900&q=80",
    afterImg:
      "https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Vikram Tiwari",
    program: "20-Week Muscle Gain",
    type: "muscle-gain",
    before: 62,
    after: 74,
    metric: "kg",
    duration: "20 weeks",
    quote:
      "I went from skinny college kid to athlete. Best decision I've ever made for myself.",
    beforeImg:
      "https://images.unsplash.com/photo-1532029837206-abbe2b7620e3?auto=format&fit=crop&w=900&q=80",
    afterImg:
      "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Sneha Verma",
    program: "12-Week Recomp",
    type: "recomp",
    before: 71,
    after: 60,
    metric: "kg",
    duration: "12 weeks",
    quote:
      "Lost 11 kg, gained confidence I didn't know I had. The trainers actually care.",
    beforeImg:
      "https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=900&q=80",
    afterImg:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Manish Yadav",
    program: "Strength Block",
    type: "muscle-gain",
    before: 80,
    after: 92,
    metric: "kg DL",
    duration: "9 months",
    quote:
      "My deadlift went from 80 kg to 160 kg. Coach Rohit literally rewrote my form.",
    beforeImg:
      "https://images.unsplash.com/photo-1546483875-ad9014c88eba?auto=format&fit=crop&w=900&q=80",
    afterImg:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Pooja Singh",
    program: "Body Toning",
    type: "weight-loss",
    before: 64,
    after: 56,
    metric: "kg",
    duration: "10 weeks",
    quote:
      "Clean, premium, and motivating. The energy you walk into every morning is unmatched.",
    beforeImg:
      "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=900&q=80",
    afterImg:
      "https://images.unsplash.com/photo-1538805060514-97d9cc17730c?auto=format&fit=crop&w=900&q=80",
  },
];

function StoryCard({ s }: { s: (typeof stories)[number] }) {
  const lost = s.before > s.after;
  const diff = Math.abs(s.before - s.after);
  return (
    <article className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-xl">
      <BeforeAfterSlider
        before={s.beforeImg}
        after={s.afterImg}
        alt={s.name}
      />
      <div className="p-6">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="font-display text-xl uppercase tracking-wider text-white">
              {s.name}
            </p>
            <p className="text-xs uppercase tracking-[0.2em] text-neon-red">
              {s.program} · {s.duration}
            </p>
          </div>
          <div className="flex items-center gap-1.5 rounded-full border border-neon-red/40 bg-neon-red/10 px-3 py-1 text-xs font-bold text-white">
            {lost ? (
              <TrendingDown className="h-3.5 w-3.5 text-neon-red" />
            ) : (
              <TrendingUp className="h-3.5 w-3.5 text-emerald-400" />
            )}
            {lost ? "-" : "+"}
            {diff} {s.metric}
          </div>
        </div>
        <div className="mt-4 flex items-start gap-2 text-sm italic text-white/80">
          <Quote className="mt-0.5 h-4 w-4 shrink-0 text-neon-red" />
          <span>{s.quote}</span>
        </div>
      </div>
    </article>
  );
}

export default function TransformationsPage() {
  return (
    <>
      <PageHero
        kicker="Transformations"
        title="Real Members."
        highlight="Real Results."
        subtitle="Drag the slider on each card. These are 100% members of THE FITNESS ZONE — no actors, no edits, no nonsense."
        image="https://images.unsplash.com/photo-1599058917765-a780eda07a3e?auto=format&fit=crop&w=2000&q=80"
      />

      <section className="py-12">
        <div className="container">
          <Reveal>
            <Tabs defaultValue="all" className="flex flex-col items-center">
              <TabsList>
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="weight-loss">Fat Loss</TabsTrigger>
                <TabsTrigger value="muscle-gain">Muscle Gain</TabsTrigger>
                <TabsTrigger value="recomp">Recomp</TabsTrigger>
              </TabsList>

              <TabsContent value="all" className="w-full">
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {stories.map((s) => (
                    <StoryCard key={s.name} s={s} />
                  ))}
                </div>
              </TabsContent>

              {(["weight-loss", "muscle-gain", "recomp"] as const).map((cat) => (
                <TabsContent key={cat} value={cat} className="w-full">
                  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {stories
                      .filter((s) => s.type === cat)
                      .map((s) => (
                        <StoryCard key={s.name} s={s} />
                      ))}
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </Reveal>
        </div>
      </section>

      {/* Wall of wins */}
      <section className="py-20 md:py-28">
        <div className="container">
          <SectionHeading
            kicker="Wall Of Wins"
            title={
              <>
                Every Number{" "}
                <span className="text-gradient-fire">Is A Person.</span>
              </>
            }
          />

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { value: "250+", label: "Total transformations" },
              { value: "1,840 kg", label: "Combined weight lost" },
              { value: "12 wks", label: "Avg time to first results" },
              { value: "97%", label: "Members hit their goal" },
            ].map((x, i) => (
              <Reveal key={x.label} delay={i * 0.05}>
                <div className="glass flex flex-col items-center gap-2 rounded-2xl p-6 text-center">
                  <Trophy className="h-6 w-6 text-neon-red" />
                  <p className="font-display text-3xl text-white">{x.value}</p>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                    {x.label}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-14 text-center">
            <Button asChild size="xl">
              <Link href="/membership">Start Your Transformation</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
