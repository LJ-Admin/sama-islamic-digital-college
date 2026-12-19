/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  corePlugins: { preflight: false },
  theme: { extend: {
    colors: { brand: { 950: '#102b25', 900: '#173b32', 700: '#27614f', 100: '#eaf2ee', gold: '#c6a15b' } },
    fontFamily: { sans: ['Open Sans', 'Arial', 'sans-serif'], display: ['Poppins', 'sans-serif'] },
    boxShadow: { soft: '0 16px 45px rgba(16, 43, 37, .09)' },
  } },
  plugins: [],
};
