/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        serif: ['"Instrument Serif"', 'ui-serif', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      colors: {
        ink: {
          DEFAULT: '#070708',
          50: '#0c0c0e',
          100: '#111114',
          200: '#17171b',
          300: '#212127',
        },
        ivory: {
          DEFAULT: '#f3efe6',
          muted: '#a9a397',
          dim: '#6d685f',
        },
        gold: {
          DEFAULT: '#d8b56d',
          light: '#f1d9a3',
          deep: '#a8843f',
        },
        line: 'rgba(243, 239, 230, 0.08)',
      },
      letterSpacing: {
        tightest: '-0.06em',
      },
      animation: {
        'spin-slow': 'spin 24s linear infinite',
        shimmer: 'shimmer 3.2s linear infinite',
        grain: 'grain 8s steps(10) infinite',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '200% 50%' },
          '100%': { backgroundPosition: '-200% 50%' },
        },
        grain: {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '10%': { transform: 'translate(-5%, -10%)' },
          '30%': { transform: 'translate(3%, -15%)' },
          '50%': { transform: 'translate(12%, 9%)' },
          '70%': { transform: 'translate(9%, 4%)' },
          '90%': { transform: 'translate(-1%, 7%)' },
        },
      },
    },
  },
  plugins: [],
};
