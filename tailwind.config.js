/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: { 950:'#0B1F3A', 900:'#0B1F3A', 850:'#102A4C', 800:'#16375E', 700:'#204C7A', 600:'#35638F' },
        accent: { 50:'#FFF9F0', 100:'#F4EDE0', 200:'#E2EAF5', 300:'#B9D8FF', 400:'#7FB3FF', 500:'#356AE6', 600:'#2855C4', 700:'#1C3D7E' },
        teal: { 50:'#FFF9F0', 100:'#F4EDE0', 200:'#E2EAF5', 300:'#B9D8FF', 400:'#7FB3FF', 500:'#356AE6', 600:'#2855C4', 700:'#1C3D7E' },
        cloud:'#F4EDE0',
        ice:'#FFF9F0',
        slate: { 50:'#FFF9F0', 100:'#F4EDE0', 200:'#E8E0D2', 300:'#B9C7D8', 400:'#879BB4', 500:'#5A6E88', 600:'#3D5573', 700:'#263F5F', 800:'#16375E', 900:'#0B1F3A' },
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
