/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Merienda palette (see docs/screens.md)
        ube: {
          DEFAULT: "#4A1F73",
          light: "#6A3699",
          deep: "#3B1A5C",
          dark: "#331352",
        },
        kamote: {
          DEFAULT: "#B8501C",
          dark: "#9A4316",
          light: "#E07A35",
          peach: "#F4C9A6",
        },
        pandan: {
          DEFAULT: "#2E8B57",
          text: "#22714A",
          bright: "#3DBE74",
        },
        lilac: {
          50: "#FBF8FD",
          100: "#F4EEF8",
          200: "#F0E8F6",
          300: "#E6DCEE",
          400: "#E2D6EC",
          on: "#E8DDF2",
          soft: "#D9C9E8",
          dim: "#C7B4DA",
        },
        ink: {
          DEFAULT: "#2A1238",
          muted: "#5E5468",
          faint: "#6F6478",
        },
        danger: "#B3261E",
      },
      fontFamily: {
        sans: ["var(--font-onest)", "system-ui", "sans-serif"],
        display: ["var(--font-gabarito)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        row: "0 1px 3px rgba(74, 31, 115, 0.1)",
        dialog: "0 18px 40px rgba(20, 6, 34, 0.35)",
      },
    },
  },
  plugins: [
    require("@tailwindcss/forms"),
    require("@tailwindcss/typography"),
    require("tailwind-scrollbar-hide"),
  ],
};
