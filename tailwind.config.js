/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{ts,tsx,js,jsx}',
    './components/**/*.{ts,tsx,js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        void: '#0b0f19',
        voidLight: '#111827',
        surface: '#1a1f2e',
        surfaceLight: '#242b3d',
        border: '#2a3145',
        borderLight: '#3a4260',
        primary: {
          DEFAULT: '#3b82f6',
          dark: '#2563eb',
          glow: '#60a5fa',
          dim: 'rgba(59,130,246,0.1)',
          bright: 'rgba(59,130,246,0.2)',
        },
        accent: {
          DEFAULT: '#06b6d4',
          glow: '#22d3ee',
          dim: 'rgba(6,182,212,0.1)',
          bright: 'rgba(6,182,212,0.2)',
        },
        purple: {
          DEFAULT: '#8b5cf6',
          glow: '#a78bfa',
          dim: 'rgba(139,92,246,0.1)',
          bright: 'rgba(139,92,246,0.2)',
        },
        text: {
          primary: '#f1f5f9',
          secondary: '#94a3b8',
          muted: '#64748b',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-glow': 'conic-gradient(from 180deg at 50% 50%, #3b82f6 0deg, #06b6d4 120deg, #8b5cf6 240deg, #3b82f6 360deg)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-delayed': 'float 6s ease-in-out 2s infinite',
        'float-slow': 'float 8s ease-in-out 1s infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'gradient-x': 'gradientX 8s ease infinite',
        'gradient-spin': 'gradientSpin 12s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '0.8', transform: 'scale(1.05)' },
        },
        gradientX: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        gradientSpin: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
      },
    },
  },
  plugins: [],
}
