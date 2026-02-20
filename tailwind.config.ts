import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50:  "#FFF9E6",
          100: "#FFF0B3",
          200: "#FFE066",
          300: "#FFD000",
          400: "#F5B800",
          500: "#E0A000",
          600: "#C47E00",
          700: "#A05E00",
          800: "#7A4200",
          900: "#4D2800",
          DEFAULT: "#C9973A",
          light: "#E8B86D",
          dark: "#8B6520",
        },
        amber: {
          DEFAULT: "#F5A623",
          dark: "#D4891A",
        },
        night: {
          900: "#080A0F",
          800: "#0D1017",
          700: "#131820",
          600: "#1A2030",
          DEFAULT: "#080A0F",
        },
        sand: "#F0D5A0",
        desert: "#C4813A",
      },
      fontFamily: {
        sans: ["'Oswald'", "'Barlow Condensed'", "sans-serif"],
        display: ["'Bebas Neue'", "'Oswald'", "sans-serif"],
        condensed: ["'Barlow Condensed'", "'Oswald'", "sans-serif"],
        body: ["'Inter'", "'Nunito Sans'", "sans-serif"],
        serif: ["'Playfair Display'", "Georgia", "serif"],
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #C9973A 0%, #E8B86D 50%, #C9973A 100%)",
        "dark-gradient": "linear-gradient(180deg, rgba(8,10,15,0) 0%, rgba(8,10,15,0.7) 60%, rgba(8,10,15,0.95) 100%)",
        "hero-overlay": "linear-gradient(to right, rgba(8,10,15,0.75) 0%, rgba(8,10,15,0.3) 60%, rgba(8,10,15,0.1) 100%)",
      },
      animation: {
        "fade-up": "fadeUp 0.8s ease forwards",
        "fade-in": "fadeIn 1s ease forwards",
        "slide-in-left": "slideInLeft 0.8s ease forwards",
        "slide-in-right": "slideInRight 0.8s ease forwards",
        "float": "float 6s ease-in-out infinite",
        "shimmer": "shimmer 2.5s infinite linear",
        "glow-pulse": "glowPulse 3s ease-in-out infinite",
        "marquee": "marquee 30s linear infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(40px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideInLeft: {
          "0%": { opacity: "0", transform: "translateX(-60px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        slideInRight: {
          "0%": { opacity: "0", transform: "translateX(60px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-18px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-1000px 0" },
          "100%": { backgroundPosition: "1000px 0" },
        },
        glowPulse: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(201,151,58,0.3)" },
          "50%": { boxShadow: "0 0 40px rgba(201,151,58,0.7)" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      boxShadow: {
        gold: "0 4px 30px rgba(201,151,58,0.4)",
        "gold-lg": "0 8px 60px rgba(201,151,58,0.5)",
        glass: "0 8px 32px rgba(0,0,0,0.4)",
        "dark-lg": "0 25px 80px rgba(0,0,0,0.8)",
      },
      backdropBlur: {
        xs: "2px",
      },
      letterSpacing: {
        "widest-2": "0.35em",
        "widest-3": "0.5em",
      },
    },
  },
  plugins: [],
};

export default config;
