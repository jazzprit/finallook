/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Arial', 'Helvetica', 'sans-serif'],
      },
      colors: {
        gold: '#E5A03F',
        amber: {
          400: '#E5A03F',
          500: '#E5A03F',
          600: '#c5842c',
        }
      }
    },
  },
  plugins: [],
}
