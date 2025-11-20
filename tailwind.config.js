/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-primary': '#4f46e5',
        'brand-secondary': '#eab308',
      },
      fontFamily: {
        raleway: ['Raleway', 'sans-serif'], 
      },
    },
  },
  plugins: [],
}

