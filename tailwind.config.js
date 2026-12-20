/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./pages/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0a0a0b',
        surface: '#141416',
        line: '#26262b',
        muted: '#b4b4bd',
        // Fill colour only, always with white on top: too dark for text or icons on black.
        brand: '#9b0e18',
        star: '#ffe600',
      },
      fontFamily: {
        sans: ['var(--font-body)', 'sans-serif'],
        display: ['var(--font-display)', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
