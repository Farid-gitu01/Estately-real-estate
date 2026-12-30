/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#173C32',
          dark: '#102B24',
          light: '#235346',
          muted: '#2E594D',
        },
        ivory: {
          DEFAULT: '#F7F5EF',
          warm: '#EFECE3',
          border: '#E5DFD3',
        },
        gold: {
          DEFAULT: '#C6A66B',
          dark: '#AD8E54',
          light: '#DEC696',
        },
        charcoal: {
          DEFAULT: '#242824',
          muted: '#5A605A',
          light: '#7A817A',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'Cambria', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      letterSpacing: {
        editorial: '0.18em',
        brand: '0.24em',
      },
      boxShadow: {
        search: '0 24px 60px -16px rgba(23, 60, 50, 0.16), 0 4px 16px -4px rgba(36, 40, 36, 0.06)',
        modal: '0 32px 80px -20px rgba(16, 43, 36, 0.35)',
        subtle: '0 10px 30px -12px rgba(23, 60, 50, 0.10)',
      },
    },
  },
  plugins: [],
};
