import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./content/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
    "./types/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "rgb(var(--ink) / <alpha-value>)",
        mist: "rgb(var(--mist) / <alpha-value>)",
        paper: "rgb(var(--paper) / <alpha-value>)",
        sand: "rgb(var(--sand) / <alpha-value>)",
        accent: "rgb(var(--accent) / <alpha-value>)",
        accentSoft: "rgb(var(--accent-soft) / <alpha-value>)",
        olive: "rgb(var(--olive) / <alpha-value>)",
        sunrise: "rgb(var(--sunrise) / <alpha-value>)",
        line: "rgb(var(--line) / <alpha-value>)",
        night: "rgb(var(--night) / <alpha-value>)",
        lahana: {
          plum: "#34123F",
          beet: "#6D2C7E",
          leaf: "#E3F0C8",
          stem: "#2F6B2C",
          sprout: "#93C63F",
          butter: "#FFD65A"
        }
      },
      fontFamily: {
        display: ["var(--font-display)", "ui-sans-serif", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "ui-sans-serif", "system-ui", "sans-serif"],
        lahana: ["var(--font-lahana)", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      boxShadow: {
        glow: "0 24px 60px rgba(10, 10, 10, 0.10)",
        panel: "0 1px 2px rgba(10, 10, 10, 0.04)"
      },
      backgroundImage: {
        "editorial-grid":
          "linear-gradient(rgba(15, 61, 80, 0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(15, 61, 80, 0.06) 1px, transparent 1px)"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translate3d(0, 0, 0)" },
          "50%": { transform: "translate3d(0, -18px, 0)" }
        },
        drift: {
          "0%, 100%": { transform: "translate3d(0, 0, 0) rotate(0deg)" },
          "50%": { transform: "translate3d(20px, -12px, 0) rotate(8deg)" }
        },
        reveal: {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        sweep: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" }
        },
        sproutPop: {
          "0%": { transform: "scale(0.55) rotate(-14deg)" },
          "60%": { transform: "scale(1.18) rotate(5deg)" },
          "100%": { transform: "scale(1) rotate(0deg)" }
        },
        leafBurst: {
          "0%": { opacity: "1", transform: "translate(0, 0) rotate(0deg) scale(0.4)" },
          "55%": { opacity: "1", transform: "translate(var(--x), var(--y)) rotate(var(--r)) scale(1.2)" },
          "100%": {
            opacity: "0",
            transform: "translate(var(--x), calc(var(--y) + 90px)) rotate(calc(var(--r) * 1.6)) scale(0.8)"
          }
        },
        snow: {
          "0%": { transform: "translate3d(0, 0, 0)" },
          "50%": { transform: "translate3d(16px, 130px, 0)" },
          "100%": { transform: "translate3d(-8px, 260px, 0)" }
        },
        busRide: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-2px) rotate(-0.6deg)" }
        },
        hop: {
          "0%, 100%": { transform: "translateY(0)" },
          "35%": { transform: "translateY(-12px) rotate(-4deg)" },
          "70%": { transform: "translateY(2px) rotate(2deg)" }
        },
        windowGlow: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.35" }
        },
        blink: {
          "0%, 92%, 100%": { transform: "scaleY(1)" },
          "96%": { transform: "scaleY(0.1)" }
        },
        letterDrop: {
          "0%": { transform: "translateY(-130%) rotate(-8deg)" },
          "60%": { transform: "translateY(6%) scaleY(0.88)" },
          "80%": { transform: "translateY(-3%) scaleY(1.04)" },
          "100%": { transform: "none" }
        },
        viewIn: {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "none" }
        },
        growDown: {
          "0%": { transform: "scaleY(0)" },
          "100%": { transform: "scaleY(1)" }
        },
        nudge: {
          "0%, 70%, 100%": { transform: "scale(1)" },
          "80%": { transform: "scale(1.18) rotate(-8deg)" },
          "90%": { transform: "scale(1.1) rotate(8deg)" }
        },
        shake: {
          "0%, 100%": { transform: "translateX(0)" },
          "25%": { transform: "translateX(-8px)" },
          "50%": { transform: "translateX(7px)" },
          "75%": { transform: "translateX(-4px)" }
        },
        wiggle: {
          "0%, 100%": { transform: "rotate(0deg)" },
          "30%": { transform: "rotate(-14deg)" },
          "65%": { transform: "rotate(12deg)" }
        },
        cardFlip: {
          "0%": { opacity: "0", transform: "rotateY(-90deg)" },
          "100%": { opacity: "1", transform: "rotateY(0deg)" }
        }
      },
      animation: {
        float: "float 9s ease-in-out infinite",
        drift: "drift 14s ease-in-out infinite",
        reveal: "reveal 700ms ease-out both",
        sweep: "sweep 22s linear infinite",
        sproutPop: "sproutPop 420ms ease-out both",
        leafBurst: "leafBurst 1s cubic-bezier(0.2, 0.8, 0.3, 1) both",
        snow: "snow 10s linear infinite",
        busRide: "busRide 700ms ease-in-out infinite",
        hop: "hop 460ms ease-out both",
        windowGlow: "windowGlow 4s ease-in-out infinite",
        blink: "blink 4.4s ease-in-out infinite",
        letterDrop: "letterDrop 720ms ease-out both",
        viewIn: "viewIn 380ms cubic-bezier(0.2, 0.8, 0.2, 1) both",
        growDown: "growDown 900ms ease-out both",
        nudge: "nudge 2.6s ease-in-out infinite",
        shake: "shake 380ms ease-in-out both",
        wiggle: "wiggle 500ms ease-in-out both",
        cardFlip: "cardFlip 420ms ease-out both"
      }
    }
  },
  plugins: []
};

export default config;
