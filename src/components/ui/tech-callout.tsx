import * as React from "react";
import { cn } from "@/lib/utils";

export interface TechCalloutProps extends React.HTMLAttributes<HTMLDivElement> {
  kicker?: string;
  variant?: "amber" | "cyan" | "green" | "neutral";
  icon?: React.ReactNode;
}

export function TechCallout({
  children,
  kicker,
  variant = "amber",
  icon,
  className,
  ...props
}: TechCalloutProps) {
  const variantStyles = {
    amber: "border-[#C5A059]/30 bg-[#C5A059]/5 text-[#64748B]",
    cyan: "border-[#C5A059]/30 bg-[#C5A059]/5 text-[#64748B]",
    green: "border-[#C5A059]/30 bg-[#C5A059]/5 text-[#64748B]",
    neutral: "border-[#EFF3F7]/30 bg-[#FAFAFA] text-[#64748B]",
  };

  const kickerStyles = {
    amber: "text-[#C5A059]",
    cyan: "text-[#C5A059]",
    green: "text-[#C5A059]",
    neutral: "text-[#64748B]",
  };

  return (
    <div
      className={cn(
        "border-l-2 p-4 sm:p-5 rounded-r-sm border-t border-r border-b border-[#EFF3F7]",
        variantStyles[variant],
        className
      )}
      {...props}
    >
      <div className="flex items-start gap-3">
        {icon && <div className="shrink-0 mt-0.5">{icon}</div>}
        <div className="flex flex-col gap-1 w-full">
          {kicker && (
            <span
              className={cn(
                "font-mono text-[11px] font-bold uppercase tracking-wider",
                kickerStyles[variant]
              )}
            >
              {kicker}
            </span>
          )}
          <div className="text-sm leading-relaxed text-[#1E293B]">{children}</div>
        </div>
      </div>
    </div>
  );
}

TechCallout.displayName = "TechCallout";
