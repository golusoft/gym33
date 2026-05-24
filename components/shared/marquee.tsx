"use client";

import { cn } from "@/lib/utils";
import { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  reverse?: boolean;
  speed?: "slow" | "normal" | "fast";
};

export function Marquee({
  children,
  className,
  reverse = false,
  speed = "normal",
}: Props) {
  const speedClass =
    speed === "slow"
      ? "[--duration:60s]"
      : speed === "fast"
        ? "[--duration:25s]"
        : "[--duration:40s]";

  return (
    <div
      className={cn(
        "group relative flex w-full overflow-hidden mask-fade-r",
        speedClass,
        className
      )}
    >
      <div
        className={cn(
          "flex shrink-0 items-center gap-8 pr-8 [animation-duration:var(--duration)] animate-marquee",
          reverse && "[animation-direction:reverse]"
        )}
      >
        {children}
      </div>
      <div
        aria-hidden="true"
        className={cn(
          "flex shrink-0 items-center gap-8 pr-8 [animation-duration:var(--duration)] animate-marquee",
          reverse && "[animation-direction:reverse]"
        )}
      >
        {children}
      </div>
    </div>
  );
}
