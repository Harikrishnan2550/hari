import * as React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "secondary" | "outline";
}

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = "default", ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={cn(
          "inline-flex items-center rounded-full px-3 py-1 text-[10px] sm:text-xs font-medium uppercase tracking-wider transition-all duration-300",
          variant === "default" && "bg-white/10 text-white border border-white/5",
          variant === "secondary" && "bg-white/5 text-zinc-400 border border-white/5",
          variant === "outline" && "bg-transparent text-zinc-400 border border-white/10",
          className
        )}
        {...props}
      />
    );
  }
);

Badge.displayName = "Badge";
