/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      fontWeight: {
        normal: "400",
        medium: "500",
        semibold: "600",
        bold: "700",
      },
      colors: {
        primary: "#9E1C15",
        "primary-bg": "#FDF2F2",
        "primary-accent": "#DE2C18",
        "primary-border": "#FF8A4C",
      },
    },
  },
  plugins: [],
};
