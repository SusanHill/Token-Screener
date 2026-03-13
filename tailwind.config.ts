import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        bg: "#07111f",
        panel: "#0d1b2a",
        panelAlt: "#12253a",
        line: "#1c3550",
        text: "#d6e7ff",
        muted: "#7f97b2",
        accent: "#2dd4bf",
        danger: "#fb7185",
        warning: "#f59e0b"
      },
      boxShadow: {
        panel: "0 18px 60px rgba(0, 0, 0, 0.35)"
      },
      backgroundImage: {
        grid: "linear-gradient(rgba(127,151,178,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(127,151,178,0.08) 1px, transparent 1px)"
      }
    }
  },
  plugins: []
};

export default config;
