/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        edu: {
          midnight: '#050510',
          navy: '#0B1026',
          purple: '#8B5CF6',
          cyan: '#00F0FF',
          blue: '#2563EB',
          pink: '#FF2E93',
          gold: '#FFB800',
          emerald: '#10B981',
          lime: '#84CC16',
          white: '#F8FAFC',
          card: '#0D1432',
          surface: '#121B42',
          border: '#1E2B60',
          neonHover: '#00F0FF',
        },
        nexora: {
          midnight: '#050510',
          navy: '#0B1026',
          purple: '#8B5CF6',
          cyan: '#00F0FF',
          blue: '#2563EB',
          pink: '#FF2E93',
          gold: '#FFB800',
          emerald: '#10B981',
          white: '#F8FAFC',
          card: '#0D1432',
          surface: '#121B42',
          border: '#1E2B60',
          neonHover: '#00F0FF',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        heading: ['Syne', 'Outfit', 'sans-serif'],
        gaming: ['Outfit', '"Plus Jakarta Sans"', 'sans-serif'],
        cyber: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        code: ['"JetBrains Mono"', 'monospace'],
        body: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'glow-cyan': '0 0 25px rgba(0, 240, 255, 0.5)',
        'glow-purple': '0 0 25px rgba(139, 92, 246, 0.5)',
        'glow-pink': '0 0 25px rgba(255, 46, 147, 0.5)',
        'glow-gold': '0 0 25px rgba(255, 184, 0, 0.5)',
        'glow-emerald': '0 0 25px rgba(16, 185, 129, 0.5)',
        'card-glass': '0 8px 32px 0 rgba(0, 0, 0, 0.57)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 5s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'spin-slow': 'spin 12s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%': { filter: 'drop-shadow(0 0 6px rgba(16, 185, 129, 0.5))' },
          '100%': { filter: 'drop-shadow(0 0 20px rgba(0, 240, 255, 0.9))' },
        }
      }
    },
  },
  plugins: [],
}
