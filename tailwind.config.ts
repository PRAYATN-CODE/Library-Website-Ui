import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand gold/amber accent
        gold: {
          50:  "#fefce8",
          100: "#fef9c3",
          200: "#fef08a",
          300: "#fde047",
          400: "#facc15",
          500: "#D4A853", // primary accent
          600: "#C4853A", // dark mode accent
          700: "#a16207",
          800: "#854d0e",
          900: "#713f12",
        },
        // Dark navy backgrounds
        navy: {
          950: "#04070F",
          900: "#080C14",
          800: "#0D1525",
          700: "#111D33",
          600: "#172340",
          500: "#1E2D50",
        },
        // Warm cream for light mode
        parchment: {
          50:  "#FDFAF5",
          100: "#F8F4EE",
          200: "#F0E8D8",
          300: "#E4D5BC",
          400: "#CDB898",
        },
      },
      fontFamily: {
        display: ["Cormorant Garamond", "Georgia", "serif"],
        sans:    ["DM Sans", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        // Subtle grid pattern for backgrounds
        "grid-dark":
          "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
        "grid-light":
          "linear-gradient(rgba(0,0,0,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.04) 1px, transparent 1px)",
        "hero-dark":
          "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(212,168,83,0.12) 0%, transparent 70%), radial-gradient(ellipse 60% 40% at 80% 30%, rgba(99,102,241,0.08) 0%, transparent 60%)",
        "hero-light":
          "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(196,133,58,0.10) 0%, transparent 70%), radial-gradient(ellipse 60% 40% at 80% 30%, rgba(99,102,241,0.05) 0%, transparent 60%)",
      },
      backgroundSize: {
        grid: "40px 40px",
      },
      backdropBlur: {
        xs: "2px",
      },
      animation: {
        "fade-up":    "fadeUp 0.6s ease forwards",
        "fade-in":    "fadeIn 0.4s ease forwards",
        shimmer:      "shimmer 2s linear infinite",
        "pulse-soft": "pulseSoft 3s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: {
          "0%":   { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%":   { opacity: "0" },
          "100%": { opacity: "1" },
        },
        shimmer: {
          "0%":   { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "0.6" },
          "50%":      { opacity: "1" },
        },
      },
      boxShadow: {
        glass:
          "0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.05)",
        "glass-light":
          "0 8px 32px rgba(0,0,0,0.10), inset 0 1px 0 rgba(255,255,255,0.8)",
        gold: "0 0 20px rgba(212,168,83,0.3)",
        card: "0 20px 60px rgba(0,0,0,0.5)",
      },
    },
  },
  plugins: [],
};

export default config;
