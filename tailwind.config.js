/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        purple: {
          500: '#7C3AED',
          600: '#6D28D9',
          400: '#A78BFA',
          300: '#C4B5FD',
        },
        yellow: {
          400: '#FACC15',
          300: '#FDE047',
        },
        red: {
          400: '#FF3B5C',
          500: '#FF3B5C',
        },
        green: {
          400: '#00FF9D',
          500: '#10B981',
        },
      },
      fontFamily: {
        display: ['Clash Display', 'sans-serif'],
        body:    ['Space Mono', 'monospace'],
        accent:  ['Unbounded', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;