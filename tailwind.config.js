/** @type {import('tailwindcss').Config} */
// Theme tokens for the "Royal and rich" palette.
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        night: '#05060f',      // midnight navy / near black background
        royal: '#2b1055',      // royal purple
        gold: { DEFAULT: '#d4af37', light: '#f5d77a', dim: '#8c7423' },
        ivory: '#f4efe6',      // body text
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gold-grad': 'linear-gradient(135deg, #d4af37 0%, #f5d77a 50%, #d4af37 100%)',
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(212,175,55,0.18), 0 10px 40px -12px rgba(212,175,55,0.25)',
        'glow-lg': '0 0 0 1px rgba(245,215,122,0.35), 0 18px 60px -10px rgba(212,175,55,0.4)',
      },
    },
  },
  plugins: [],
}
