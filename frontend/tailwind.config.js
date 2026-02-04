/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'tafp-blue': '#3F5770',  // Azul grisáceo del logo
        'tafp-gold': '#C7B283',  // Dorado de la pluma
        'tafp-bg': '#E8ECF1',    // Fondo gris claro
      },
      fontFamily: {
        'sans': ['ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}