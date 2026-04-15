import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "bg-primary": "#050508",
        "bg-secondary": "#0a0a12",
        "bg-card": "#0d0d18",
        "bg-elevated": "#131320",
        "accent-green": "#00ff41",
        "accent-cyan": "#00d4ff",
        "accent-red": "#ff0055",
        "accent-orange": "#ff6b00",
        "text-primary": "#e2e4ea",
        "text-secondary": "#7a7f8e",
        "text-dim": "#3d3f4a",
      },
      fontFamily: {
        orbitron: ["var(--font-orbitron)", "monospace"],
        mono: ["var(--font-jetbrains)", "monospace"],
        rajdhani: ["var(--font-rajdhani)", "sans-serif"],
      },
      animation: {
        "pulse-green": "pulseGreen 2s cubic-bezier(0.4,0,0.6,1) infinite",
        blink: "blink 1s step-end infinite",
        scanline: "scanMove 12s linear infinite",
        "glow-line": "glowLine 2s ease-out forwards",
        "border-trace": "borderTrace 0.6s ease forwards",
      },
      keyframes: {
        pulseGreen: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.4" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        scanMove: {
          "0%": { transform: "translateY(0)" },
          "100%": { transform: "translateY(4px)" },
        },
        glowLine: {
          "0%": { width: "0%" },
          "100%": { width: "100%" },
        },
        borderTrace: {
          "0%": { backgroundPosition: "0% 0%" },
          "100%": { backgroundPosition: "100% 100%" },
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};

export default config;
