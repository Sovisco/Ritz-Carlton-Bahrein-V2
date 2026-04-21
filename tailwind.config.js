/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        body: ['Inter', 'sans-serif'],
        handwritten: ['"Pinyon Script"', 'cursive'],
        arabic: ['Amiri', 'serif'],
        'arabic-display': ['"Reem Kufi"', 'sans-serif'],
      },
      letterSpacing: {
        couture: '0.25em',
        luxe: '0.3em',
      },
    },
  },
  plugins: [],
}
