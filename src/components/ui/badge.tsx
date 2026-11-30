import * as React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "amber" | "cyan" | "green" | "neutral" | "gold" | "ivory";
}

export function Badge({
  className,
  variant = "gold",
  children,
  ...props
}: BadgeProps) {
  const variantStyles = {
    gold: "border-[#C5A059]/30 bg-[#C5A059]/10 text-[#C5A059]",
    amber: "border-[#C5A059]/30 bg-[#C5A059]/10 text-[#C5A059]",
    cyan: "border-[#C5A059]/30 bg-[#C5A059]/10 text-[#C5A059]",
    green: "border-[#C5A059]/30 bg-[#C5A059]/10 text-[#C5A059]",
    neutral: "border-[#EFF3F7]/30 bg-[#FAFAFA] text-[#64748B]",
    ivory: "border-[#EFF3F7]/30 bg-[#F5F7FA] text-[#1E293B]",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider rounded-sm border",
        variantStyles[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}

Badge.displayName = "Badge";