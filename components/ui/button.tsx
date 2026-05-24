import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold uppercase tracking-wider transition-all duration-300 disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-red/60",
  {
    variants: {
      variant: {
        default:
          "bg-neon-red text-white shadow-[0_0_24px_rgba(255,45,45,0.45)] hover:shadow-[0_0_40px_rgba(255,45,45,0.7)] hover:bg-[#ff4747] hover:scale-[1.03] active:scale-[0.98]",
        ghost:
          "border border-white/15 bg-white/[0.03] text-white backdrop-blur-md hover:border-neon-red/60 hover:bg-white/[0.06] hover:shadow-[0_0_24px_rgba(255,45,45,0.25)]",
        outline:
          "border border-neon-red/60 bg-transparent text-white hover:bg-neon-red/10 hover:shadow-[0_0_24px_rgba(255,45,45,0.4)]",
        gold:
          "bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-500 text-black shadow-[0_0_24px_rgba(245,197,66,0.45)] hover:shadow-[0_0_40px_rgba(245,197,66,0.7)]",
        link: "text-neon-red underline-offset-4 hover:underline",
      },
      size: {
        sm: "h-9 px-4 text-xs",
        default: "h-11 px-6 py-2",
        lg: "h-14 px-8 text-base",
        xl: "h-16 px-10 text-base",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
