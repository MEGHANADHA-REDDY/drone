/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#00B4FF',
        },
        accent: {
          DEFAULT: '#6CE8FF',
        },
        text: {
          DEFAULT: '#E8EEF3',
        },
        'bg-start': {
          DEFAULT: '#030712',
        },
        'bg-mid': {
          DEFAULT: '#0B1B2C',
        },
        'bg-end': {
          DEFAULT: '#102F44',
        },
      },
    },
  },
  plugins: [],
}

