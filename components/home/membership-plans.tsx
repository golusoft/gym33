"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/shared/section-heading";
import { plans } from "@/lib/data";
import { cn } from "@/lib/utils";

export function MembershipPlans() {
  return (
    <section id="plans" className="relative py-24 md:py-32">
      <div className="container">
        <SectionHeading
          kicker="Membership"
          title={
            <>
              Choose Your{" "}
              <span className="text-gradient-fire">Transformation.</span>
            </>
          }
          subtitle="Premium plans, transparent pricing. Save up to 33% with our annual elite tier."
        />

        {/* Urgency banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mt-10 flex max-w-2xl items-center justify-center gap-3 rounded-full border border-neon-red/30 bg-neon-red/5 px-5 py-2 text-sm text-white/85"
        >
          <Sparkles className="h-4 w-4 text-neon-red" />
          <span>
            <span className="font-bold text-neon-red">Limited:</span> First 50
            members get up to <span className="font-bold">25% OFF</span> + free
            assessment.
          </span>
        </motion.div>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {plans.map((plan, i) => {
            const isFeatured = plan.badge === "Most Popular";
            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className={cn(
                  "group relative flex flex-col rounded-3xl border p-8 backdrop-blur-xl transition-all",
                  isFeatured
                    ? "border-neon-red/50 bg-gradient-to-b from-neon-red/15 via-black/80 to-black shadow-neon lg:-translate-y-4 lg:scale-[1.03]"
                    : "border-white/10 bg-white/[0.03] hover:border-neon-red/40 hover:shadow-[0_0_30px_rgba(255,45,45,0.2)] hover:-translate-y-1"
                )}
              >
                {/* Badge */}
                {plan.badge ? (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge variant={isFeatured ? "default" : "gold"}>
                      {isFeatured ? <Sparkles className="h-3 w-3" /> : null}
                      {plan.badge}
                    </Badge>
                  </div>
                ) : null}

                {/* Decorative glow */}
                {isFeatured ? (
                  <div
                    aria-hidden
                    className="pointer-events-none absolute -top-10 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-neon-red/40 blur-3xl"
                  />
                ) : null}

                <div className="relative">
                  <p className="font-display text-sm uppercase tracking-[0.3em] text-muted-foreground">
                    {plan.name}
                  </p>

                  <div className="mt-4 flex items-end gap-2">
                    <span className="font-display text-5xl text-white md:text-6xl">
                      ₹{plan.price.toLocaleString("en-IN")}
                    </span>
                    <span className="pb-2 text-sm text-muted-foreground">
                      / {plan.period}
                    </span>
                  </div>
                  {plan.originalPrice ? (
                    <p className="mt-1 text-sm text-muted-foreground">
                      <span className="line-through">
                        ₹{plan.originalPrice.toLocaleString("en-IN")}
                      </span>{" "}
                      <span className="font-bold text-neon-red">
                        Save{" "}
                        {Math.round(
                          ((plan.originalPrice - plan.price) /
                            plan.originalPrice) *
                            100
                        )}
                        %
                      </span>
                    </p>
                  ) : null}

                  <p className="mt-4 text-sm text-white/75">
                    {plan.description}
                  </p>
                </div>

                <ul className="relative mt-8 space-y-3">
                  {plan.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-3 text-sm text-white/85"
                    >
                      <span
                        className={cn(
                          "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
                          isFeatured
                            ? "bg-neon-red text-white shadow-neon-soft"
                            : "bg-white/10 text-white"
                        )}
                      >
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>

                <div className="relative mt-8 pt-2">
                  <Button
                    asChild
                    size="lg"
                    variant={isFeatured ? "default" : "ghost"}
                    className="w-full"
                  >
                    <Link href="/contact">{plan.cta}</Link>
                  </Button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
