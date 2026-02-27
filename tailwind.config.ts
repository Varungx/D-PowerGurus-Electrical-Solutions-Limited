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
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: {
          DEFAULT: "#007BFF", // Electric Blue
          dark: "#0056b3",
          light: "#3395ff",
        },
        secondary: {
          DEFAULT: "#FFD700", // Deep Yellow/Gold
          dark: "#ccac00",
          light: "#ffe033",
        },
        charcoal: {
          DEFAULT: "#1A1A1A",
          dark: "#121212",
          light: "#2A2A2A",
        },
      },
    },
  },
  plugins: [],
};
export default config;
