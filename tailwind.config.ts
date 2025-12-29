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
        primary: {
          green: "#003e3c", // Primary green color
          "green-dark": "#002b29", // Darker green
          "green-light": "#005a57", // Lighter green
          cyan: "#06b6d4", // Cyan accent color
          "cyan-dark": "#0891b2", // Darker cyan
          "cyan-light": "#22d3ee", // Lighter cyan
          white: "#FFFFFF",
        },
      },
    },
  },
  plugins: [],
};
export default config;

