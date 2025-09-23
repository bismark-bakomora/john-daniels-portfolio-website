/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: '#0D0D0D',
        gold: '#FFD700',
        redaccent: '#FF3B3B',
        tealhighlight: '#00D9C0'
      }
    },
  },
  plugins: [],
}

