/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        emerald: {
          400: '#34d399',
          500: '#10b981',
          600: '#059669',
        },
      },
      backgroundColor: {
        'dark': '#0a0a0a',
        'dark-secondary': '#1a1a1a',
        'dark-card': '#1f1f1f',
      },
      borderColor: {
        'dark': '#2a2a2a',
      },
    },
  },
  plugins: [],
}
