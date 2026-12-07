/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: { 950: '#08090B', 900: '#111317', 850: '#191D23', 800: '#252B33', 700: '#39424D', 600: '#4D5865' },
        accent: { 50: '#F8FAFC', 100: '#F1F4F7', 200: '#E2E7EC', 300: '#CBD2DA', 400: '#AEB7C2', 500: '#7D8996', 600: '#5E6976', 700: '#414B56' },
        teal: { 50: '#F8FAFC', 100: '#F1F4F7', 200: '#E2E7EC', 300: '#CBD2DA', 400: '#AEB7C2', 500: '#7D8996', 600: '#5E6976', 700: '#414B56' },
        cloud: '#F8FAFC', ice: '#F1F4F7', slate: '#66717D',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'Inter', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
      },
      animation: { 'spin-slow': 'spin 16s linear infinite' },
    },
  },
  plugins: [],
};
