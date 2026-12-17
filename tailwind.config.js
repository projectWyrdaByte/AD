/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./pages/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0a0a0b',
        surface: '#141416',
        line: '#26262b',
        muted: '#b4b4bd',
        accent: '#ff4d57',
        brand: '#d6202f',
        brand2: '#b0285f',
      },
      fontFamily: {
        sans: ['var(--font-body)', 'sans-serif'],
        display: ['var(--font-display)', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
