// [FRONTEND CHANGE START: Tailwind CSS Configuration with Living Aurora Borealis Keyframes]
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-pink': '#FA6186',
        'brand-yellow': '#FFDD39',
        'brand-blue': '#119EF6',
        'aurora-cyan': '#00F5D4',
        'aurora-teal': '#06B6D4',
        'aurora-emerald': '#10B981',
        'surface-bg': '#04070D',
        'surface-card': '#131B2A',
        'text-main': '#F8FAFC',
        'text-muted': '#94A3B8',
        'border-subtle': 'rgba(255, 255, 255, 0.1)',
      },
      fontFamily: {
        highlight: ['Fredoka', 'cursive', 'sans-serif'],
        body: ['Roboto', 'sans-serif'],
        sans: ['Roboto', 'sans-serif'],
        mono: ['Roboto', 'sans-serif'],
      },
      animation: {
        'aurora-flow-1': 'auroraFlow1 14s ease-in-out infinite alternate',
        'aurora-flow-2': 'auroraFlow2 18s ease-in-out infinite alternate',
        'aurora-drift': 'auroraDrift 22s ease-in-out infinite alternate',
        'aurora-breathe': 'auroraBreathe 8s ease-in-out infinite alternate',
        'aurora-fringe': 'auroraFringe 11s ease-in-out infinite alternate',
        'aurora-shimmer': 'auroraShimmer 6s ease-in-out infinite alternate',
      },
      keyframes: {
        auroraFlow1: {
          '0%': { transform: 'translate3d(0%, 0%, 0) scale(1) skewX(0deg) rotate(0deg)', opacity: '0.65' },
          '35%': { transform: 'translate3d(7%, -4%, 0) scale(1.15) skewX(-6deg) rotate(2deg)', opacity: '0.92' },
          '70%': { transform: 'translate3d(-5%, 6%, 0) scale(1.04) skewX(4deg) rotate(-2deg)', opacity: '0.78' },
          '100%': { transform: 'translate3d(5%, -3%, 0) scale(1.10) skewX(-3deg) rotate(1.5deg)', opacity: '0.88' },
        },
        auroraFlow2: {
          '0%': { transform: 'translate3d(0%, 0%, 0) scale(1) skewX(0deg) rotate(0deg)', opacity: '0.60' },
          '35%': { transform: 'translate3d(-7%, 5%, 0) scale(1.12) skewX(5deg) rotate(-3deg)', opacity: '0.88' },
          '70%': { transform: 'translate3d(5%, -5%, 0) scale(1.02) skewX(-4deg) rotate(2deg)', opacity: '0.72' },
          '100%': { transform: 'translate3d(-4%, 3%, 0) scale(1.08) skewX(3deg) rotate(-1.5deg)', opacity: '0.82' },
        },
        auroraDrift: {
          '0%': { transform: 'translate3d(0, 0px, 0) scale(1)', opacity: '0.45' },
          '50%': { transform: 'translate3d(-4%, -24px, 0) scale(1.14)', opacity: '0.80' },
          '100%': { transform: 'translate3d(4%, 20px, 0) scale(0.96)', opacity: '0.55' },
        },
        auroraBreathe: {
          '0%': { transform: 'scale(1) translate3d(0, 0, 0)', opacity: '0.40' },
          '50%': { transform: 'scale(1.12) translate3d(2%, -10px, 0)', opacity: '0.82' },
          '100%': { transform: 'scale(0.98) translate3d(-1%, 12px, 0)', opacity: '0.50' },
        },
        auroraFringe: {
          '0%': { transform: 'translate3d(-3%, 0, 0) scale(1)', opacity: '0.35' },
          '50%': { transform: 'translate3d(5%, -8px, 0) scale(1.12)', opacity: '0.60' },
          '100%': { transform: 'translate3d(-2%, 6px, 0) scale(0.98)', opacity: '0.38' },
        },
        auroraShimmer: {
          '0%': { opacity: '0.3', transform: 'scale(0.98) skewY(-2deg)' },
          '50%': { opacity: '0.75', transform: 'scale(1.06) skewY(2deg)' },
          '100%': { opacity: '0.35', transform: 'scale(1) skewY(-1deg)' },
        },
      },
    },
  },
  plugins: [],
};
// [FRONTEND CHANGE END: Tailwind CSS Configuration with Living Aurora Borealis Keyframes]