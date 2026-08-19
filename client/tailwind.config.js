/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        olive: {
          50: "#f5f7f3",
          100: "#e7ece4",
          200: "#ced9ca",
          300: "#aabda4",
          400: "#839b7c",
          500: "#627c5c",
          600: "#4b6347",
          700: "#3c4f3a",
          800: "#32402f",
          900: "#2a3528",
          950: "#151d17",
        },
        gold: {
          50: "#fbf8ef",
          100: "#f5edda",
          200: "#ead8b2",
          300: "#dcb979",
          400: "#cc9744",
          500: "#b77e2f",
          600: "#996326",
          700: "#784a22",
          800: "#633d20",
          900: "#54351f",
        },
      },
      boxShadow: {
        soft: "0 12px 36px rgba(15,31,22,.08)",
        gold: "0 10px 30px rgba(183,126,47,.18)",
      },
      fontFamily: { arabic: ["Tahoma", "Arial", "sans-serif"] },
    },
  },
  plugins: [],
};
