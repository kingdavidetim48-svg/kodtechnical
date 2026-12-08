import * as React from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps extends React.HTMLAttributes<HTMLDivElement> {
  kicker?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  /** id passed to the inner <h2> for aria-labelledby on the parent <section> */
  id?: string;
}

export function SectionHeading({
  className,
  kicker,
  title,
  subtitle,
  align = "left",
  tone = "light",
  id,
  ...props
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className
      )}
      {...props}
    >
      {kicker && (
        <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#8C733E] flex items-center gap-2">
          <span
            className="inline-block w-2 h-2 rounded-full bg-telemetry-green animate-pulse"
            aria-hidden="true"
          />
          {kicker}
        </span>
      )}
      <h2
        id={id}
        className={cn(
          "font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight leading-tight",
          tone === "dark" ? "text-white" : "text-[#1E293B]"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "text-base max-w-2xl leading-relaxed",
            tone === "dark" ? "text-[#CBD5E1]" : "text-[#64748B]"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
