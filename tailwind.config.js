/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        vinho: {
          50: '#FDF2F3',
          100: '#FCE7E8',
          200: '#F8D0D3',
          300: '#F1A8AE',
          400: '#E5747D',
          500: '#C4454D',
          600: '#A33239', // Cor Principal da Marca Louzada
          700: '#89272D',
          800: '#722227',
          900: '#5E1E22',
          950: '#350C0F',
        },
        // Remapeia amber para a paleta vinho #A33239 para manter 100% de consistência visual
        amber: {
          50: '#FDF2F3',
          100: '#FCE7E8',
          200: '#F8D0D3',
          300: '#F1A8AE',
          400: '#E5747D',
          500: '#A33239',
          600: '#89272D',
          700: '#722227',
          800: '#5E1E22',
          900: '#491619',
          950: '#350C0F',
        },
        brand: {
          navy: '#0B192C',
          darkBlue: '#1E3E62',
          blue: '#1e3a8a',
          accent: '#A33239',      // Vinho Louzada
          accentHover: '#89272D',
          wine: '#A33239',
          wineLight: '#FDF2F3',
          gold: '#A33239',
          lightGold: '#FCE7E8',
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
        glow: '0 0 25px -3px rgba(163, 50, 57, 0.35)',
      }
    },
  },
  plugins: [],
}
