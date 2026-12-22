/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        candy: {
          hotpink: '#FF4D8D',
          babypink: '#FFB3D1',
          blush: '#FFF0F6',
          lavender: '#C4B5FD',
          lilac: '#F3E8FF',
          purple: '#9333EA',
          skyblue: '#38BDF8',
          skysoft: '#E0F2FE',
          peach: '#FB923C',
          peachsoft: '#FFEDD5',
          turquoise: '#14B8A6',
          mintsoft: '#CCFBF1',
          sunshine: '#FACC15',
          yellowsoft: '#FEF9C3',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        display: ['Fredoka', 'Plus Jakarta Sans', 'sans-serif'],
        handwriting: ['Caveat', 'cursive'],
        serif: ['Playfair Display', 'serif'],
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
        'float-reverse': 'floatRev 7s ease-in-out infinite',
        'pulse-subtle': 'pulseSubtle 3s ease-in-out infinite',
        'spin-slow': 'spin 12s linear infinite',
        'heartbeat': 'heartbeat 1.6s ease-in-out infinite',
        'gradient-x': 'gradientX 12s ease infinite',
        'wiggle': 'wiggle 2.2s ease-in-out infinite',
        'eq-1': 'eqBar 0.9s ease-in-out infinite',
        'eq-2': 'eqBar 0.65s ease-in-out infinite 0.15s',
        'eq-3': 'eqBar 0.8s ease-in-out infinite 0.3s',
        'eq-4': 'eqBar 0.7s ease-in-out infinite 0.1s',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-14px) rotate(3deg)' },
        },
        floatRev: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(12px) rotate(-3deg)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '0.92', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.03)' },
        },
        heartbeat: {
          '0%, 100%': { transform: 'scale(1)' },
          '14%': { transform: 'scale(1.16)' },
          '28%': { transform: 'scale(1)' },
          '42%': { transform: 'scale(1.16)' },
          '70%': { transform: 'scale(1)' },
        },
        gradientX: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-2deg)' },
          '50%': { transform: 'rotate(2deg)' },
        },
        eqBar: {
          '0%, 100%': { transform: 'scaleY(0.35)' },
          '50%': { transform: 'scaleY(1)' },
        },
      }
    },
  },
  plugins: [],
}
