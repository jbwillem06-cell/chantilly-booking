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
        "brand-blue": "#2666FF",
        "brand-yellow": "#FFD84D",
        "brand-green": "#2DD4A6",
        "brand-navy": "#031B43",
        "brand-cream": "#FFF8EA",
        "brand-lime": "#C5FF7D",
        "brand-sky": "#8FE4FF",
        "brand-white": "#FFFFFF",
      },
      borderRadius: {
        bubble: "2.5rem",
        pill: "999px",
      },
      boxShadow: {
        "brand-card": "0 24px 60px rgba(3, 27, 67, 0.15)",
        "brand-soft": "0 18px 40px rgba(38, 102, 255, 0.25)",
      },
      backgroundImage: {
        "family-grid":
          "radial-gradient(circle at 1px 1px, rgba(38, 102, 255, 0.25) 1px, transparent 0)",
      },
      backgroundSize: {
        "family-grid": "24px 24px",
      },
      fontFamily: {
        display: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        "content-tight": "960px",
      },
    },
  },
  plugins: [],
};

export default config;
