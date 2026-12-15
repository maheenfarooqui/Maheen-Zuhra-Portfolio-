import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "#000000",
          elevated: "#0A0A0A",
          hover: "#111111",
        },
        text: {
          primary: "#FFFFFF",
          secondary: "#A1A1A1",
          tertiary: "#6E6E6E",
        },
        border: {
          DEFAULT: "#1F1F1F",
          strong: "#2A2A2A",
        },
        // color-mix keeps opacity modifiers (e.g. text-accent/60) working with the variable.
        accent:
          "color-mix(in srgb, var(--accent) calc(<alpha-value> * 100%), transparent)",
      },
      borderRadius: {
        sm: "4px",
        md: "8px",
        lg: "12px",
      },
      fontFamily: {
        heading: ["var(--font-heading)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      maxWidth: {
        container: "1280px",
      },
    },
  },
  plugins: [],
};

export default config;
