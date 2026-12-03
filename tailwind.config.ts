import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./features/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0A0A0C", surface: "#111114", raised: "#17171B",
        gold: { DEFAULT: "#E8B84B", bright: "#F5C451" },
        ink: "#ECE9E2", muted: "#8A8780", up: "#3DDC97", down: "#FF5C5C",
      },
      fontFamily: { sans: ["var(--font-inter)", "system-ui", "sans-serif"], display: ["var(--font-grotesk)", "system-ui", "sans-serif"] },
    },
  },
  plugins: [],
} satisfies Config;
