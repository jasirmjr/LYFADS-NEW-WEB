/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: '#09090B',
          950: '#050507',
          900: '#09090B',
          850: '#111116',
          800: '#18181B',
          700: '#27272A',
        },
        brand: {
          50: '#fef2f2',
          100: '#fee2e2',
          200: '#fecaca',
          300: '#fca5a5',
          400: '#f87171',
          500: '#ef4444',
          600: '#dc2626', // Signature Energetic Crimson Red from Reference
          700: '#b91c1c',
          800: '#991b1b',
          900: '#7f1d1d',
          red: '#dc2626',
        }
      },
      fontFamily: {
        sans: ['Outfit', '"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Montserrat', 'Outfit', '"Plus Jakarta Sans"', 'sans-serif'],
        heading: ['Montserrat', 'Outfit', '"Plus Jakarta Sans"', 'sans-serif'],
      },
      letterSpacing: {
        tighter: '-0.04em',
        tight: '-0.02em',
      },
      boxShadow: {
        'glow': '0 0 40px -10px rgba(220, 38, 38, 0.25)',
        'glow-lg': '0 0 60px -15px rgba(220, 38, 38, 0.35)',
      }
    },
  },
  plugins: [],
}
