import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: "#FF5F24"
      },
      boxShadow: {
        premium: "0 20px 40px rgba(0,0,0,0.12)"
      }
    }
  },
  plugins: []
};

export default config;
