module.exports = {
  content: [ 
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        pink: {
          50: '#FFF0F5',
          100: '#FFD6E0',
          200: '#FFB3C6',
          300: '#FF95B1',
          400: '#FF779C',
          500: '#FF85A2',
          600: '#FF6B8B',
          700: '#E64D73',
          800: '#CC335C',
          900: '#B31A45',
        },
        dark: {
          600: '#4B5563',
          700: '#334155',
          800: '#1E293B',
          900: '#0F172A',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
    require('@tailwindcss/line-clamp'),
  ],
}