/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: {
          base: '#FAF7F0',
          deep: '#F0E9D6',
        },
        ink: {
          primary: '#2C2416',
          soft: '#6B5D45',
        },
        accent: {
          saffron: '#D4A04F',
          maroon: '#7A2E1F',
        },
        divider: '#D9CFB7',
      },
      fontFamily: {
        serif: ['"Noto Serif"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        thai: ['"IBM Plex Sans Thai"', '"Sarabun"', 'system-ui', 'sans-serif'],
        pali: ['"Noto Serif"', 'Georgia', 'serif'],
      },
      maxWidth: {
        article: '760px',
      },
    },
  },
  plugins: [],
}
