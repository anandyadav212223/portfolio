import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    container: {
      center: true,
      padding: '1.5rem',
      screens: { '2xl': '1400px' },
    },
    extend: {
      colors: {
        bg: '#050505',
        surface: 'rgba(255,255,255,0.045)',
        border: 'rgba(255,255,255,0.09)',
        ink: '#f3f4f7',
        'ink-dim': '#9aa0ac',
        'ink-dimmer': '#6b7078',
        blue: { DEFAULT: '#3d8bff', soft: '#6ea8ff' },
        purple: { DEFAULT: '#9b6bff', soft: '#c4a8ff' },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(120deg, #3d8bff, #9b6bff)',
        'gradient-text': 'linear-gradient(100deg, #ffffff 10%, #6ea8ff 55%, #c4a8ff 90%)',
      },
      keyframes: {
        floaty: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        pulseNode: {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '1' },
        },
      },
      animation: {
        floaty: 'floaty 6s ease-in-out infinite',
        pulseNode: 'pulseNode 2.6s ease-in-out infinite',
      },
      borderRadius: {
        xl2: '1.25rem',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};

export default config;
