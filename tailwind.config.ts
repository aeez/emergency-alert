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
        sage: {
          50:  "#F8FAF8",
          100: "#EFF3EF",
          200: "#D6E8D8",
          300: "#A8C5AC",
          400: "#7A9E7E",
          500: "#5C8560",
          600: "#4E7354",
          700: "#2D4F31",
          800: "#1A2E1A",
        },
      },
      fontFamily: {
        syne: ["Syne", "sans-serif"],
        dm: ["DM Sans", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
