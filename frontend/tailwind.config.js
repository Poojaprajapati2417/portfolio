/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      keyframes: {
        slide: {
          '0%': { left: '-10%' },
          '100%': { left: '100%' },
        },
      },
      animation: {
        slide: 'slide 2s linear infinite',
      },
    },
  },
  plugins: [],
}