import type { Metadata } from "next";
import Link from "next/link";
import {
  CalendarRange,
  Check,
  Clock4,
  Crown,
  Flame,
  Heart,
  ShieldCheck,
  Sparkles,
  UserPlus,
} from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { MembershipPlans } from "@/components/home/membership-plans";
import { FAQ } from "@/components/home/faq";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Membership Plans — Premium Fitness Pricing",
  description:
    "Affordable, transparent membership plans for Sheikhpura's most premium gym. Monthly, quarterly, yearly, and personal training packages available.",
};

const addOns = [
  {
    icon: UserPlus,
    name: "Personal Training",
    price: "₹4,999",
    period: "/ month",
    desc: "Dedicated 1-on-1 coach, custom workout plan, weekly check-ins, faster results.",
    perks: ["3 sessions / week", "Custom workout plan", "Weekly progress audit"],
  },
  {
    icon: Flame,
    name: "Weight Loss Program",
    price: "₹6,999",
    period: "/ 12 weeks",
    desc: "Signature 12-week fat-loss protocol — workouts, diet plan & accountability.",
    perks: ["Custom diet plan", "InBody analysis (3x)", "Weekly weigh-ins"],
  },
  {
    icon: Heart,
    name: "Couple Plan",
    price: "₹2,499",
    period: "/ month",
    desc: "Train with your partner — shared membership, double the motivation.",
    perks: ["2 full memberships", "Couple's class access", "Photo session"],
  },
];

const compareRows = [
  { label: "Full gym access", monthly: true, quarterly: true, yearly: true },
  { label: "Cardio + strength zones", monthly: true, quarterly: true, yearly: true },
  { label: "Locker & changing", monthly: true, quarterly: true, yearly: true },
  { label: "Welcome assessment", monthly: true, quarterly: true, yearly: true },
  { label: "Personal training", monthly: false, quarterly: "1 / week", yearly: "Unlimited" },
  { label: "Custom workout plan", monthly: false, quarterly: true, yearly: true },
  { label: "Diet plan", monthly: false, quarterly: true, yearly: true },
  { label: "InBody analysis", monthly: false, quarterly: false, yearly: "Quarterly" },
  { label: "Supplement discount", monthly: false, quarterly: false, yearly: true },
  { label: "Guest passes", monthly: false, quarterly: false, yearly: "4 / year" },
  { label: "Membership freeze", monthly: false, quarterly: "7 days", yearly: "30 days" },
];

function Cell({ value }: { value: boolean | string }) {
  if (value === true)
    return (
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-neon-red/15 text-neon-red">
        <Check className="h-4 w-4" strokeWidth={3} />
      </span>
    );
  if (value === false)
    return <span className="text-white/20">—</span>;
  return (
    <span className="text-xs font-semibold uppercase tracking-wider text-white">
      {value}
    </span>
  );
}

export default function MembershipPage() {
  return (
    <>
      <PageHero
        kicker="Membership Plans"
        title="Pick Your Pace."
        highlight="Crush Your Goals."
        subtitle="Transparent pricing. Premium experience. Every plan unlocks Sheikhpura's most loved gym."
        image="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=2000&q=80"
      />

      {/* Plans */}
      <MembershipPlans />

      {/* Add-on programs */}
      <section className="py-20 md:py-28">
        <div className="container">
          <SectionHeading
            kicker="Add-on Programs"
            title={
              <>
                Specialty{" "}
                <span className="text-gradient-fire">Programs.</span>
              </>
            }
            subtitle="Stack a goal-specific program on top of any membership for accelerated results."
          />
          <div className="mt-14 grid gap-5 lg:grid-cols-3">
            {addOns.map((a, i) => (
              <Reveal key={a.name} delay={i * 0.08}>
                <div className="glass glow-on-hover relative h-full overflow-hidden rounded-3xl p-7">
                  <div
                    aria-hidden
                    className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-neon-red/20 blur-2xl"
                  />
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-neon-red/40 bg-neon-red/10 text-neon-red shadow-neon-soft">
                    <a.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl uppercase tracking-wider text-white">
                    {a.name}
                  </h3>
                  <div className="mt-2 flex items-end gap-2">
                    <span className="font-display text-3xl text-white">
                      {a.price}
                    </span>
                    <span className="pb-1 text-xs text-muted-foreground">
                      {a.period}
                    </span>
                  </div>
                  <p className="mt-4 text-sm text-muted-foreground">{a.desc}</p>
                  <ul className="mt-5 space-y-2">
                    {a.perks.map((p) => (
                      <li
                        key={p}
                        className="flex items-center gap-2 text-sm text-white/85"
                      >
                        <Check className="h-3.5 w-3.5 text-neon-red" />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <Button
                    asChild
                    variant="ghost"
                    className="mt-6 w-full"
                    size="default"
                  >
                    <Link href="/contact">Enquire Now</Link>
                  </Button>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Compare table */}
      <section className="py-20 md:py-28">
        <div className="container">
          <SectionHeading
            kicker="Compare Plans"
            title={
              <>
                What&apos;s{" "}
                <span className="text-gradient-fire">Included.</span>
              </>
            }
          />
          <Reveal>
            <div className="mt-12 overflow-x-auto rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-xl">
              <table className="w-full min-w-[640px] text-sm">
                <thead>
                  <tr className="border-b border-white/10 text-left">
                    <th className="px-6 py-5 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                      Feature
                    </th>
                    <th className="px-6 py-5 text-center">
                      <p className="font-display text-base uppercase text-white">
                        Monthly
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        ₹1,499
                      </p>
                    </th>
                    <th className="px-6 py-5 text-center">
                      <Badge>
                        <Sparkles className="h-3 w-3" /> Popular
                      </Badge>
                      <p className="mt-2 font-display text-base uppercase text-white">
                        Quarterly
                      </p>
                      <p className="text-xs text-muted-foreground">₹3,999</p>
                    </th>
                    <th className="px-6 py-5 text-center">
                      <Badge variant="gold">
                        <Crown className="h-3 w-3" /> Best Value
                      </Badge>
                      <p className="mt-2 font-display text-base uppercase text-white">
                        Yearly
                      </p>
                      <p className="text-xs text-muted-foreground">₹11,999</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {compareRows.map((row, i) => (
                    <tr
                      key={row.label}
                      className={
                        i % 2 === 0
                          ? "border-b border-white/5 bg-white/[0.02]"
                          : "border-b border-white/5"
                      }
                    >
                      <td className="px-6 py-4 text-white/90">{row.label}</td>
                      <td className="px-6 py-4 text-center">
                        <Cell value={row.monthly} />
                      </td>
                      <td className="px-6 py-4 text-center">
                        <Cell value={row.quarterly} />
                      </td>
                      <td className="px-6 py-4 text-center">
                        <Cell value={row.yearly} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Guarantees */}
      <section className="py-20 md:py-28">
        <div className="container">
          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                icon: ShieldCheck,
                title: "Result Guarantee",
                desc: "Stay consistent for 12 weeks — see visible results or extended coaching free.",
              },
              {
                icon: CalendarRange,
                title: "Free Trial",
                desc: "Walk in for a complimentary 1-day pass + body composition assessment.",
              },
              {
                icon: Clock4,
                title: "Flexible Timings",
                desc: "Open 5 AM – 10 PM. Train when it fits your life — not the other way.",
              },
            ].map((g, i) => (
              <Reveal key={g.title} delay={i * 0.1}>
                <div className="glass rounded-3xl p-7 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-neon-red/40 bg-neon-red/10 text-neon-red shadow-neon-soft">
                    <g.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-display text-xl uppercase tracking-wider text-white">
                    {g.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">{g.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FAQ />
    </>
  );
}
