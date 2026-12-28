/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#071529',
          900: '#0B1F3A',
          800: '#122D54',
          700: '#1B3B6F',
          600: '#275091'
        },
        gold: {
          300: '#F8DA78',
          400: '#F5C542',
          500: '#D4AF37',
          600: '#B8860B',
          700: '#8F6808'
        }
      },
      fontFamily: {
        sans: ['Inter', 'Noto Sans Devanagari', 'sans-serif']
      }
    }
  },
  plugins: []
};
