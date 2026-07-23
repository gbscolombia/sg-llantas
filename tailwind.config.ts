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
        sg: {
          red: "#C41E2A",
          "red-dark": "#8F1620",
          black: "#0A0A0A",
          silver: "#C7C9CC",
          white: "#FFFFFF",
        },
      },
      fontFamily: {
        heading: ["var(--font-oswald)", "sans-serif"],
        body: ["var(--font-barlow)", "sans-serif"],
      },
      backgroundImage: {
        "metal-gradient":
          "linear-gradient(180deg, #E8EAEC 0%, #C7C9CC 45%, #9EA1A6 55%, #C7C9CC 100%)",
        "red-gradient": "linear-gradient(135deg, #C41E2A 0%, #8F1620 100%)",
        "dark-gradient": "linear-gradient(180deg, #0A0A0A 0%, #1A1A1C 100%)",
      },
      boxShadow: {
        hard: "6px 6px 0 0 rgba(10, 10, 10, 0.9)",
        "hard-red": "6px 6px 0 0 rgba(196, 30, 42, 0.9)",
        glow: "0 0 30px rgba(196, 30, 42, 0.35)",
      },
    },
  },
  plugins: [],
};
export default config;
