import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#14213D",
        accent: "#FF6B35",
        sand: "#FFF4E8",
        leaf: "#2A9D8F",
        gold: "#FFB703"
      },
      fontFamily: {
        sans: ["Poppins", "ui-sans-serif", "system-ui"],
        display: ["Space Grotesk", "ui-sans-serif", "system-ui"]
      },
      boxShadow: {
        soft: "0 14px 30px rgba(20, 33, 61, 0.08)"
      },
      backgroundImage: {
        "hero-glow": "radial-gradient(circle at top left, rgba(255,183,3,0.45), transparent 38%), radial-gradient(circle at top right, rgba(42,157,143,0.28), transparent 32%), linear-gradient(135deg, #FFF4E8 0%, #ffffff 60%)"
      }
    }
  },
  plugins: []
};

export default config;

