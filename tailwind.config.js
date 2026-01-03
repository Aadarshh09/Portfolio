/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./**/*.{js,ts,jsx,tsx}",
    "./js/**/*.{js,ts,jsx,tsx}",
    "!./node_modules/**",
  ],
  theme: {
    extend: {
      colors: {
        'bg-900': '#0b1020',
        'neon-cyan': '#00f5ff',
        'neon-magenta': '#ff4dd2',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
        display: ['Orbitron', 'ui-sans-serif'],
      },
      backgroundImage: {
        'radial-blob': "radial-gradient(circle at 10% 20%, rgba(0,245,255,0.06), transparent 15%), radial-gradient(circle at 80% 80%, rgba(255,77,210,0.05), transparent 20%)",
      },
      keyframes: {
        float: {
          '0%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
          '100%': { transform: 'translateY(0px)' },
        },
      },
      animation: {
        float: 'float 12s ease-in-out infinite',
      },
    },
  },
  plugins: [],
} 