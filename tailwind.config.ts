import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0a0a0a",
        surface: "#111111",
        card: "#1a1a1a",
        "primary-green": "#2d6a4f",
        "primary-light": "#40916c",
        accent: "#d4a017",
        "accent-light": "#f0c040",
        "text-primary": "#f5f5f5",
        "text-muted": "#9ca3af",
        border: "#2a2a2a",
        foreground: "#f5f5f5",
      },
      fontFamily: {
        playfair: ["Playfair Display", "serif"],
        inter: ["Inter", "sans-serif"],
      },
      backgroundImage: {
        "felt-gradient":
          "radial-gradient(ellipse at 50% 0%, #2d6a4f22 0%, transparent 70%)",
        "hero-gradient":
          "linear-gradient(to bottom, #0a0a0a00 0%, #0a0a0a 100%)",
        "green-glow":
          "radial-gradient(ellipse at center, #2d6a4f33 0%, transparent 70%)",
      },
      keyframes: {
        "fade-in-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        pulse: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.4" },
        },
      },
      animation: {
        "fade-in-up": "fade-in-up 0.7s ease-out forwards",
        "fade-in": "fade-in 0.5s ease-out forwards",
        "pulse-slow": "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
    },
  },
  plugins: [],
};
export default config;
