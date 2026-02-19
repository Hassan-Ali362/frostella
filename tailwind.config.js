/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        peach: '#FF9B7A',
        'baby-pink': '#FF6B9D',
        cream: '#FFE5B4',
        mint: '#7FD8A0',
        'light-brown': '#B8956A',
        'rose': '#D63864',
        'rose-dark': '#A82C4E',
        'deep-purple': '#8B5CF6',
        'deep-pink': '#EC4899',
      },
      fontFamily: {
        'heading': ['Fredoka', 'cursive'],
        'body': ['Inter', 'sans-serif'],
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'float-slow': 'float 4s ease-in-out infinite',
        'bounce-slow': 'bounce 2s infinite',
        'spin-slow': 'spin 8s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        }
      }
    },
  },
  plugins: [],
}
