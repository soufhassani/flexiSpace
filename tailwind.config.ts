import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      color: {
        wood: {
          50: "#fbf7f3",
          100: "#f5efe6",
          200: "#eadbc8",
          300: "#dec7a9",
          400: "#d0a77f",
          500: "#c58a5b",
          600: "#b97047",
          700: "#9a583c",
          800: "#7f4836",
          900: "#673c2f",
        },
      },
      fontFamily: {
        sans: ['"Cairo"', "Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
