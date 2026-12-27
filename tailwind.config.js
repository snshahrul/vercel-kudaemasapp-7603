/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          red: "#B01116",
          dark: "#7A0B0F",
          black: "#0D0D0D",
          ink: "#121214",
          light: "#F5F3EF",
          cream: "#FBFAF8",
          sand: "#EAE5DD",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["'Plus Jakarta Sans'", "Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(13,13,13,0.04), 0 8px 24px -12px rgba(13,13,13,0.18)",
        lift: "0 24px 48px -20px rgba(13,13,13,0.35)",
        glow: "0 16px 40px -12px rgba(176,17,22,0.55)",
      },
      borderRadius: {
        "4xl": "2rem",
      },
    },
  },
  plugins: [],
};
