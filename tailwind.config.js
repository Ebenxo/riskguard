/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: {
          base: '#0B0F14',
          elevated: '#111821',
          surface: '#161E2A',
          overlay: '#1C2638',
        },
        accent: {
          blue: '#4F7BFF',
          violet: '#8B5CF6',
          'blue-dim': '#2D4DB3',
        },
        risk: {
          safe: '#10B981',
          'safe-dim': '#064E3B',
          warning: '#F59E0B',
          'warning-dim': '#78350F',
          danger: '#EF4444',
          'danger-dim': '#7F1D1D',
        },
        ink: {
          primary: '#F8FAFC',
          secondary: '#94A3B8',
          tertiary: '#64748B',
          muted: '#334155',
        },
        border: {
          subtle: '#1E2A38',
          default: '#243044',
          strong: '#2E3F56',
        },
      },
      fontFamily: {
        sans: [
          'Inter',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'sans-serif',
        ],
        mono: ['"Geist Mono"', '"Fira Code"', 'monospace'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'accent-gradient': 'linear-gradient(135deg, #4F7BFF 0%, #8B5CF6 100%)',
        'accent-gradient-subtle':
          'linear-gradient(135deg, rgba(79,123,255,0.15) 0%, rgba(139,92,246,0.15) 100%)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 8s linear infinite',
        float: 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      boxShadow: {
        glow: '0 0 40px rgba(79,123,255,0.15)',
        'glow-sm': '0 0 20px rgba(79,123,255,0.1)',
        'glow-danger': '0 0 20px rgba(239,68,68,0.2)',
        'glow-safe': '0 0 20px rgba(16,185,129,0.2)',
        inner: 'inset 0 1px 0 rgba(255,255,255,0.05)',
      },
    },
  },
  plugins: [],
}
