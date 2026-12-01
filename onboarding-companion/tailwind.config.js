/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        fabric: {
          navy: '#000911',
          blue: '#005FFF',
          green: '#1BEE92',
          red: '#FF3302',
          yellow: '#FFC100',
          grey: '#3A3A3A',
          mist: '#E2E7EA',
        },
      },
      fontFamily: {
        sans: ['Roboto', 'system-ui', 'sans-serif'],
        heading: ['Poppins', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
