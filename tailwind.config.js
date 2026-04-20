/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1877F2',
        accent: '#0056D2',
        background: '#FFFFFF',
        section: '#F0F2F5',
        text: '#1C1E21',
        hover: '#E7F3FF',
      },
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif'],
        'inter': ['Inter', 'sans-serif'],
      },
      fontSize: {
        'h1': '2.5rem',
        'h2': '2rem',
        'body': '1rem',
        'body-lg': '1.2rem',
      }
    },
  },
  plugins: [],
}
