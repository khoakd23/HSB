/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "siba-red": "#b91c1c",
        "siba-brown": "#4A1D1D",
      },
    },
  },
  plugins: [],
};
