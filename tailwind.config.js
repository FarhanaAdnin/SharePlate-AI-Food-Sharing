/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: '#2E7D58', // The distinct green from the screenshots
        secondary: '#5C6BC0', // The purple/indigo from the AI card
        bgLight: '#F3F4F6',
      }
    },
  },
  plugins: [],
}