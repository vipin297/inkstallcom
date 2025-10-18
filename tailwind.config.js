/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{css,js,ts,jsx,tsx}",
  ],
  theme: {
    fontFamily: {
      sans: ['Onest', 'Arial', 'sans-serif'],
    },
    extend: {
      animation: {
        'float-slow': 'float 8s ease-in-out infinite',
        'float-medium': 'float 10s ease-in-out infinite',
        'float-slow-reverse': 'float 12s ease-in-out infinite reverse',
        'float-6s': 'float 6s ease-in-out infinite',
        'float-4s': 'float 4s ease-in-out infinite',
        'float-delay-4s': 'float 4s ease-in-out infinite 2s',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '25%': { transform: 'translate(-10px, 15px)' },
          '50%': { transform: 'translate(10px, -15px)' },
          '75%': { transform: 'translate(-15px, -10px)' },
        },
      },
      translate: {
        '1/5': '20%',
        '1/10': '10%',
        '1/20': '5%',
        '2/5': '40%',
      },
    },
  },
  plugins: [],
}
