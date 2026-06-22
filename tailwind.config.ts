import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        charcoal: {
          DEFAULT: "#0F0F0F",
          50: "#1a1a1a",
          100: "#141414",
          900: "#0F0F0F",
        },
        saffron: {
          DEFAULT: "#E6A34A",
          light: "#F0B96A",
          dark: "#C4862A",
        },
        ivory: {
          DEFAULT: "#F8F5F0",
          dark: "#EDE8E0",
        },
        maroon: {
          DEFAULT: "#5C1E1E",
          light: "#7A2828",
          dark: "#3E1212",
        },
        gold: {
          DEFAULT: "#D4AF37",
          light: "#E8C547",
          dark: "#B8962A",
        },
      },
      fontFamily: {
        playfair: ["Playfair Display", "Georgia", "serif"],
        inter: ["Inter", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "hero-gradient":
          "linear-gradient(135deg, rgba(15,15,15,0.95) 0%, rgba(92,30,30,0.4) 50%, rgba(15,15,15,0.9) 100%)",
        "saffron-gradient":
          "linear-gradient(135deg, #E6A34A 0%, #C4862A 100%)",
        "glass-gradient":
          "linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)",
      },
      animation: {
        "fade-up": "fadeUp 0.8s ease-out forwards",
        "fade-in": "fadeIn 1s ease-out forwards",
        "glow-pulse": "glowPulse 3s ease-in-out infinite",
        "float": "float 6s ease-in-out infinite",
        "shimmer": "shimmer 2s linear infinite",
        "gradient-shift": "gradientShift 8s ease infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        glowPulse: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(230,163,74,0.3)" },
          "50%": { boxShadow: "0 0 60px rgba(230,163,74,0.6)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        gradientShift: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
      },
      boxShadow: {
        "glass": "0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.1)",
        "gold-glow": "0 0 40px rgba(230,163,74,0.3)",
        "card-hover": "0 20px 60px rgba(0,0,0,0.5), 0 0 30px rgba(230,163,74,0.1)",
        "luxury": "0 25px 80px rgba(0,0,0,0.6)",
      },
    },
  },
  plugins: [],
};

export default config;
