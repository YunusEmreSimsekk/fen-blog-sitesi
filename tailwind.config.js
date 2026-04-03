/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'fen-orange': '#FF8C00',
        'fen-yellow': '#FFD700',
        'fen-dark': '#333333',
        'fen-bg': '#FFFDF5',
      },
    },
  },
  plugins: [],
};