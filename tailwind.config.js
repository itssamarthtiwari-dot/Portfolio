/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: { 950: '#06101F', 900: '#0B1B31', 850: '#142943', 800: '#1D3858', 700: '#294B70', 600: '#3B638C' },
        accent: { 50: '#F8FAFC', 100: '#E3EEFF', 200: '#C9DEFF', 300: '#A8C9FF', 400: '#78A9F5', 500: '#3478E5', 600: '#2864C7', 700: '#25364D' },
        teal: { 50: '#F8FAFC', 100: '#E3EEFF', 200: '#C9DEFF', 300: '#A8C9FF', 400: '#78A9F5', 500: '#3478E5', 600: '#2864C7', 700: '#25364D' },
        cloud: '#F8FAFC', ice: '#E3EEFF', slate: '#25364D',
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
