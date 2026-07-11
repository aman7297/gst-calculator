/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0A0E1F',
        navy: '#0F1430',
        // Namespaced under `brand` so custom shades never collide with
        // Tailwind's own indigo-50..900 / cyan-50..900 / violet-50..900
        // palettes.
        brand: {
          DEFAULT: '#2158E4',
          dark: '#1642B0',
          indigo: '#5B3EE8',
          cyan: '#22D3EE',
          violet: '#8B5CF6'
        }
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        sans: ['Inter', 'sans-serif']
      },
      boxShadow: {
        glow: '0 0 30px -6px rgba(34, 211, 238, 0.45)'
      }
    }
  },
  plugins: []
}
