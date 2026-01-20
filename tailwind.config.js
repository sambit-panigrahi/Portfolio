/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        darkbg: "#020617",
        darkcard: "#0f172a",
        accent: "#38bdf8",
        muted: "#94a3b8"
      }
    }
  },
  plugins: []
};
