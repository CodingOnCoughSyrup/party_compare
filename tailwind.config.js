/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        pastelBlue: '#cfe8ff',
        pastelPink: '#ffd6e7',
        pastelGreen: '#d7ffd9',
        pastelYellow: '#fff5cc',
        pastelViolet: '#e4d7ff',
        pastelTeal: '#d7fff7',
      },
      boxShadow: {
        soft: '0 10px 25px rgba(0,0,0,0.08)'
      }
    },
  },
  plugins: [],
}
