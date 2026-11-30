"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "outline" | "gold" | "dark";
  size?: "sm" | "md" | "lg";
  icon?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({
    className,
    variant = "primary",
    size = "md",
    icon,
    children,
    disabled,
    ...props
  }, ref) => {
    const baseStyles =
      "relative inline-flex items-center justify-center font-semibold tracking-normal transition-all duration-200 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none active:translate-y-[1px] group";

    const sizeStyles = {
      sm: "h-9 px-3.5 text-xs rounded-sm gap-1.5",
      md: "h-11 px-5 text-sm rounded-sm gap-2",
      lg: "h-13 px-7 text-base rounded-sm gap-2.5",
    };

    const variantStyles = {
      primary:
        "bg-[#C5A059] text-[#FAFAFA] font-bold border border-transparent shadow-sm hover:bg-[#B28D46] hover:shadow-gold-glow transition-all",
      gold:
        "bg-[#C5A059] text-[#FAFAFA] font-bold border border-transparent shadow-sm hover:bg-[#B28D46] hover:shadow-gold-glow transition-all",
      secondary:
        "bg-transparent text-[#1E293B] border border-[#1E293B]/20 font-semibold hover:bg-[#F5F7FA] hover:border-[#C5A059] transition-all",
      ghost:
        "bg-transparent text-[#C5A059] hover:text-[#B28D46] font-mono lowercase tracking-normal px-0 hover:bg-transparent transition-colors",
      outline:
        "bg-transparent text-[#1E293B] border border-[#1E293B] hover:bg-[#1E293B] hover:text-white transition-all",
      dark:
        "bg-[#1E293B] text-[#FAFAFA] border border-[#1E293B] hover:bg-[#0F172A] hover:border-[#C5A059] transition-all",
    };

    return (
      <button
        ref={ref}
        disabled={disabled}
        className={cn(baseStyles, sizeStyles[size], variantStyles[variant], className)}
        {...props}
      >
        {children}
        {icon && (
          <span className="transition-transform duration-280 group-hover:translate-x-1 flex-shrink-0">
            {icon}
          </span>
        )}
      </button>
    );
  }
);

Button.displayName = "Button";