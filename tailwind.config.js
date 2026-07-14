/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#111111',
        ivory: '#FFFFFF',
        gold: '#C8A96A',
        cream: '#F8F6F2',
        mist: '#ECECEC',
      },
      fontFamily: {
        display: ['Didot', 'Cormorant Garamond', 'Playfair Display', 'Georgia', 'serif'],
        body: ['Inter', 'SF Pro Display', 'Segoe UI', 'Arial', 'sans-serif'],
      },
      boxShadow: {
        aurelia: '0 24px 80px rgba(17, 17, 17, 0.12)',
        gold: '0 18px 60px rgba(200, 169, 106, 0.22)',
      },
      backgroundImage: {
        'soft-radial': 'radial-gradient(circle at top, rgba(200,169,106,0.18), transparent 34rem)',
      },
    },
  },
  plugins: [],
};
