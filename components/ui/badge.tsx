import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wider transition-colors",
  {
    variants: {
      variant: {
        default:
          "border-neon-red/40 bg-neon-red/15 text-neon-red shadow-[0_0_18px_rgba(255,45,45,0.25)]",
        outline: "border-white/15 bg-white/[0.04] text-white",
        gold: "border-amber-400/40 bg-amber-400/10 text-amber-300 shadow-[0_0_18px_rgba(245,197,66,0.25)]",
        success:
          "border-emerald-500/40 bg-emerald-500/10 text-emerald-300",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
