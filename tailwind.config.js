/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#04101F',
          900: '#081B33',
          850: '#0A2242',
          800: '#0C2A4D',
          700: '#123B68',
          600: '#1B4E82',
        },
        accent: {
          50: '#F3F8FF',
          100: '#EAF3FF',
          200: '#D6E8FF',
          300: '#B9D8FF',
          400: '#5B9BFF',
          500: '#2563EB',
          600: '#1D4ED8',
          700: '#1E40AF',
        },
        teal: {
          50: '#F0FCFA',
          100: '#D7F7F2',
          200: '#BDEFE7',
          300: '#5CD6C8',
          400: '#16B8A6',
          500: '#0FA395',
          600: '#087F78',
          700: '#066560',
        },
        cloud: '#F8FBFF',
        ice: '#EAF3FF',
        slate: '#52677D',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'Inter', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
      },
      animation: {
        'spin-slow': 'spin 16s linear infinite',
      },
    },
  },
  plugins: [],
};
