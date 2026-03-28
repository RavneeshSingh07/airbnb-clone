/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          light: '#FF5A5F',
          DEFAULT: '#FF385C',
          dark: '#E31C5F',
        },
        secondary: '#00A699',
        dark: '#484848',
        light: '#767676',
        accent: '#FC642D',
      },
      fontFamily: {
        brand: ['Outfit', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'premium': '0 6px 16px rgba(0,0,0,0.12)',
        'premium-hover': '0 8px 24px rgba(0,0,0,0.15)',
      }
    },
  },
  plugins: [],
}
