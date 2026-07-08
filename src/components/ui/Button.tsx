import * as React from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center rounded-full font-semibold tracking-wide transition-all duration-300 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none cursor-pointer",
          // Variants
          variant === "primary" && "btn-silver text-xs uppercase tracking-wider",
          variant === "secondary" && "bg-transparent text-white border border-white/15 hover:bg-white/5 hover:border-white/25 text-xs uppercase tracking-wider",
          variant === "outline" && "border border-white/10 bg-transparent text-zinc-300 hover:text-white hover:bg-white/5 text-xs uppercase tracking-wider",
          variant === "ghost" && "bg-transparent hover:bg-white/5 text-zinc-400 hover:text-white text-xs uppercase tracking-wider",
          // Sizes
          size === "sm" && "h-10 px-5",
          size === "md" && "h-12 px-6",
          size === "lg" && "h-14 px-8",
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";
