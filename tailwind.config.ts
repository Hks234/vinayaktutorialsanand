import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        royal: "#1BA3E0",
        navy: "#0B2C5A",
        plum: "#0B2C5A",
        grape: "#163E73",
        blush: "#FDE8E8",
        hot: "#D61F26",
        orange: "#D61F26",
        ice: "#EAF6FC",
      },
      fontFamily: {
        sans: ["var(--font-outfit)", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["var(--font-outfit)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 24px 60px -32px rgba(11, 44, 90, 0.28)",
      },
    },
  },
  plugins: [],
};

export default config;
