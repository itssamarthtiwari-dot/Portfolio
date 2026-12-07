/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: { 950:'#07162E', 900:'#07162E', 850:'#0B1D38', 800:'#102544', 700:'#183253', 600:'#27415F' },
        accent: { 50:'#FFFFFF', 100:'#F7F9FC', 200:'#F0F4F9', 300:'#E8EEF7', 400:'#E8EEF7', 500:'#E8EEF7', 600:'#E8EEF7', 700:'#E8EEF7' },
        teal: { 50:'#FFFFFF', 100:'#F7F9FC', 200:'#F0F4F9', 300:'#E8EEF7', 400:'#E8EEF7', 500:'#E8EEF7', 600:'#E8EEF7', 700:'#E8EEF7' },
        cloud:'#E8EEF7', ice:'#FFFFFF', slate:'#07162E',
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
