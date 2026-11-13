/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#0B192C',
          darkBlue: '#1E3E62',
          blue: '#1e3a8a',
          accent: '#D97706',      // Gold / Warm amber accent
          accentHover: '#B45309',
          gold: '#F59E0B',
          lightGold: '#FEF3C7',
          surface: '#F8FAFC',
          card: '#FFFFFF',
          border: '#E2E8F0',
          muted: '#64748B',
          dark: '#0F172A',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        subtle: '0 1px 3px 0 rgba(0, 0, 0, 0.05), 0 1px 2px 0 rgba(0, 0, 0, 0.03)',
        card: '0 4px 6px -1px rgba(11, 25, 44, 0.05), 0 2px 4px -1px rgba(11, 25, 44, 0.03)',
        elevated: '0 10px 25px -3px rgba(11, 25, 44, 0.08), 0 4px 6px -2px rgba(11, 25, 44, 0.04)',
        glow: '0 0 20px -3px rgba(217, 119, 6, 0.25)',
      }
    },
  },
  plugins: [],
}
