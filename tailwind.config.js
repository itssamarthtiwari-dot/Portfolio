/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: { 950:'#0B1426', 900:'#14213D', 850:'#1B2B4B', 800:'#243657', 700:'#344966', 600:'#52647C' },
        accent: { 50:'#F7FBEF', 100:'#EEF7D9', 200:'#DFF0B8', 300:'#C5F36B', 400:'#B2E64D', 500:'#91C735', 600:'#719E27', 700:'#587B1E' },
        teal: { 50:'#F7FBEF', 100:'#EEF7D9', 200:'#DFF0B8', 300:'#C5F36B', 400:'#B2E64D', 500:'#91C735', 600:'#719E27', 700:'#587B1E' },
        cloud:'#F4EDE0', ice:'#FFFDF8', slate:'#647087',
      },
      fontFamily: {
        display:['"Space Grotesk"','Inter','sans-serif'],
        body:['Inter','sans-serif'],
        serif:['"Instrument Serif"','Georgia','serif'],
      },
      animation: { 'spin-slow':'spin 16s linear infinite' },
    },
  },
  plugins: [],
};
