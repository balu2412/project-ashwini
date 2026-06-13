/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        ashwini: {
          bg:        'var(--ashwini-bg)',
          surface:   'var(--ashwini-surface)',
          card:      'var(--ashwini-card)',
          border:    'var(--ashwini-border)',
          'border-light': 'var(--ashwini-border-light)',
          primary:   'var(--ashwini-primary)',
          'primary-dark': 'var(--ashwini-primary-dark)',
          secondary: 'var(--ashwini-secondary)',
          warning:   'var(--ashwini-warning)',
          danger:    'var(--ashwini-danger)',
          success:   'var(--ashwini-success)',
          text:      'var(--ashwini-text)',
          muted:     'var(--ashwini-muted)',
          subtle:    'var(--ashwini-subtle)',
        },
      },
      fontFamily: {
        sans:    ['Inter', 'system-ui', 'sans-serif'],
        display: ['Syne', 'Inter', 'sans-serif'],
        mono:    ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'pulse-slow':  'pulse 3s ease-in-out infinite',
        'fade-in':     'fadeIn 0.3s ease-out',
        'slide-up':    'slideUp 0.3s ease-out',
        'ecg':         'ecgMove 4s linear infinite',
      },
      keyframes: {
        fadeIn:  { from: { opacity: 0 }, to: { opacity: 1 } },
        slideUp: { from: { opacity: 0, transform: 'translateY(10px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
        ecgMove: { '0%': { strokeDashoffset: '1000' }, '100%': { strokeDashoffset: '0' } },
      },
      boxShadow: {
        'glow-primary': '0 0 20px rgba(0, 201, 167, 0.2)',
        'glow-danger':  '0 0 20px rgba(239, 68, 68, 0.2)',
        'card':         '0 4px 24px rgba(0, 0, 0, 0.4)',
      },
    },
  },
  plugins: [],
};
