/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: '#090b10',
        emerald: '#191b24',
        champagne: '#c9a875',
        ivory: '#f3efe7'
      },
      fontFamily: {
        sans: ['DM Sans', 'Hind Siliguri', 'sans-serif'],
        bengali: ['Hind Siliguri', 'sans-serif']
      }
    }
  },
  plugins: []
}