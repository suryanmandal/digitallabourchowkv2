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
        dlc: {
          // 600-Family Brand Color Tokens
          blue: "#2120EA",
          "blue-hover": "#1A1ABB",
          "blue-dark": "#14138C",
          "blue-light": "#F1F4F9",
          primary: "#2120EA",
          "primary-hover": "#1A1ABB",
          "primary-dark": "#14138C",
          secondary: "#FF0076",
          success: "#00CA98",
          warning: "#FFBB3D",
          danger: "#FF0008",
          info: "#00A2FF",
          light: "#F1F4F9",
          muted: "#78787C",
          dark: "#1E1926",
          black: "#00000A",
        },
      },
      fontFamily: {
        sans: ["var(--font-roboto)", "Roboto", "system-ui", "sans-serif"],
        heading: ["var(--font-poppins)", "Poppins", "system-ui", "sans-serif"],
        display: ["var(--font-poppins)", "Poppins", "system-ui", "sans-serif"],
        poppins: ["var(--font-poppins)", "Poppins", "system-ui", "sans-serif"],
        roboto: ["var(--font-roboto)", "Roboto", "system-ui", "sans-serif"],
      },
      keyframes: {
        "marquee-rtl": {
          "0%": { transform: "translate3d(0, 0, 0)" },
          "100%": { transform: "translate3d(-50%, 0, 0)" },
        },
        "marquee-ltr": {
          "0%": { transform: "translate3d(-50%, 0, 0)" },
          "100%": { transform: "translate3d(0, 0, 0)" },
        },
      },
      animation: {
        marquee: "marquee-rtl 25s linear infinite",
        "marquee-rtl": "marquee-rtl 25s linear infinite",
        "marquee-ltr": "marquee-ltr 38s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
