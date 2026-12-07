/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: '#071c17',
        emerald: '#0c3027',
        champagne: '#d8bd83',
        ivory: '#f5f2e9'
      },
      fontFamily: {
        sans: ['DM Sans', 'Hind Siliguri', 'sans-serif'],
        bengali: ['Hind Siliguri', 'sans-serif']
      }
    }
  },
  plugins: []
}