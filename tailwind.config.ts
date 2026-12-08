import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        ivory: {
          light: "#FAFAFA",
          base: "#F5F7FA",
          surface: "#EFF3F7",
          dark: "#1E293B",
          muted: "#64748B",
        },
        gold: {
          champagne: "#F4E7BD",
          primary: "#C5A059",
          bright: "#D4AF37",
          hover: "#B28D46",
          muted: "#8C733E",
          subtle: "rgba(197, 160, 89, 0.15)",
          border: "rgba(197, 160, 89, 0.40)",
        },
        amber: {
          primary: "#C5A059",
          hover: "#B28D46",
          subtle: "rgba(197, 160, 89, 0.15)",
        },
        telemetry: {
          cyan: "#06B6D4",
          green: "#10B981",
          red: "#EF4444",
        },
        industrial: {
          white: "#FAFAFA",
          platinum: "#CBD5E1",
          silver: "#94A3B8",
          dark: "#1E293B",
        },
        border: {
          subtle: "rgba(100, 116, 123, 0.15)",
          medium: "rgba(100, 116, 123, 0.25)",
          active: "rgba(197, 160, 89, 0.50)",
        },
      },
      fontFamily: {
        display: ["var(--font-poppins)", "system-ui", "sans-serif"],
        body: ["var(--font-rubik)", "system-ui", "sans-serif"],
        sans: ["var(--font-rubik)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      fontSize: {
        "display-1": ["4rem", { lineHeight: "1.08", letterSpacing: "-0.025em" }],
        "display-1-mobile": ["2.5rem", { lineHeight: "1.08", letterSpacing: "-0.025em" }],
        "heading-1": ["3rem", { lineHeight: "1.15", letterSpacing: "-0.020em" }],
        "heading-2": ["2.25rem", { lineHeight: "1.22", letterSpacing: "-0.015em" }],
        "heading-3": ["1.375rem", { lineHeight: "1.30", letterSpacing: "-0.010em" }],
        "body-lg": ["1.125rem", { lineHeight: "1.60" }],
        "body-base": ["0.938rem", { lineHeight: "1.55" }],
        "body-sm": ["0.813rem", { lineHeight: "1.50", letterSpacing: "0.005em" }],
        "technical": ["0.75rem", { lineHeight: "1.40", letterSpacing: "0.080em" }],
        "metric": ["3.25rem", { lineHeight: "1.00", letterSpacing: "-0.030em" }],
      },
      spacing: {
        "1": "4px",
        "2": "8px",
        "3": "12px",
        "4": "16px",
        "6": "24px",
        "8": "32px",
        "9": "36px",
        "10": "40px",
        "11": "44px",
        "12": "48px",
        "13": "52px",
        "14": "56px",
        "16": "64px",
        "18": "72px",
        "20": "80px",
        "24": "96px",
        "28": "112px",
        "32": "128px",
      },
      height: {
        "13": "52px",
        "18": "72px",
        "20": "80px",
      },
      borderRadius: {
        none: "0px",
        sm: "4px",
        DEFAULT: "6px",
        md: "6px",
        lg: "8px",
        xl: "12px",
      },
      boxShadow: {
        "industrial-sm": "0 1px 2px rgba(0, 0, 0, 0.05)",
        "industrial-md": "0 4px 12px rgba(0, 0, 0, 0.1), 0 0 0 1px rgba(255, 255, 255, 0.8)",
        "industrial-lg": "0 12px 24px rgba(0, 0, 0, 0.15), 0 0 0 1px rgba(255, 255, 255, 0.6)",
        "amber-glow": "0 0 15px rgba(197, 160, 89, 0.15)",
        "gold-glow": "0 0 15px rgba(197, 160, 89, 0.15)",
        "gold-glow-lg": "0 0 30px rgba(197, 160, 89, 0.20)",
        "ivory-elevated": "0 4px 14px -2px rgba(0, 0, 0, 0.08), 0 0 0 1px rgba(18, 21, 27, 0.04)",
      },
      maxWidth: {
        "7xl": "1280px",
        "3xl": "740px",
        xl: "580px",
      },
      screens: {
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
        "2xl": "1536px",
      },
      transitionTimingFunction: {
        industrial: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      transitionDuration: {
        "150": "150ms",
        "280": "280ms",
        "400": "400ms",
        "500": "500ms",
      },
      animation: {
        "ping-slow": "ping 2s cubic-bezier(0, 0, 0.2, 1) infinite",
        "fade-in": "fadeIn 400ms cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "slide-down": "slideDown 280ms cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "telemetry-pulse": "telemetryPulse 3s ease-in-out infinite",
      },
      keyframes: {
        ping: {
          "75%, 100%": {
            transform: "scale(2)",
            opacity: "0",
          },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideDown: {
          "0%": { opacity: "0", transform: "translateY(-8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        telemetryPulse: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.4" },
        },
      },
    },
  },
  plugins: [],
};

export default config;