/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        dark: '#0a0e27',
        'dark-secondary': '#1a1f3a',
        'dark-tertiary': '#2a2f4a',
        'accent-primary': '#6a4aff',
        'accent-secondary': '#ff6b9d',
        'accent-tertiary': '#3acfff',
        'glass-light': 'rgba(255, 255, 255, 0.1)',
        'glass-lighter': 'rgba(255, 255, 255, 0.05)',
      },
      fontFamily: {
        display: ['Space Grotesk', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-lg': ['72px', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display-md': ['48px', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display-sm': ['36px', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
        'heading-lg': ['28px', { lineHeight: '1.3', letterSpacing: '-0.01em' }],
        'heading-md': ['22px', { lineHeight: '1.4', letterSpacing: '0em' }],
        'heading-sm': ['18px', { lineHeight: '1.5', letterSpacing: '0.5px' }],
        'body-lg': ['16px', { lineHeight: '1.6', letterSpacing: '0px' }],
        'body-md': ['14px', { lineHeight: '1.6', letterSpacing: '0px' }],
        'body-sm': ['12px', { lineHeight: '1.5', letterSpacing: '0.25px' }],
      },
      animation: {
        'gradient-shift': 'gradient-shift 3s ease infinite',
        'float': 'float 3s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'scroll-indicator': 'scroll-indicator 1.5s ease-in-out infinite',
        'shimmer': 'shimmer 2s ease-in-out infinite',
      },
      keyframes: {
        'gradient-shift': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(20px)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        },
        'scroll-indicator': {
          '0%': { transform: 'translateY(0)', opacity: '1' },
          '50%': { opacity: '0.5' },
          '100%': { transform: 'translateY(8px)', opacity: '0' },
        },
        'shimmer': {
          '0%, 100%': { opacity: '0.2' },
          '50%': { opacity: '1' },
        },
      },
      backdropFilter: {
        'blur-lg': 'blur(16px)',
        'blur-xl': 'blur(24px)',
      },
      boxShadow: {
        'glow': '0 0 30px rgba(106, 74, 255, 0.3)',
        'glow-pink': '0 0 30px rgba(255, 107, 157, 0.3)',
        'glow-cyan': '0 0 30px rgba(58, 207, 255, 0.3)',
        'glass': 'inset 0 0 1px rgba(255, 255, 255, 0.2)',
      },
    },
  },
  plugins: [
    require('tailwindcss/plugin')(({ addUtilities, e }) => {
      const newUtilities = {
        '.glass': {
          '@apply bg-glass-light backdrop-blur-lg border border-glass-lighter': {},
        },
        '.glass-darker': {
          '@apply bg-dark-secondary/40 backdrop-blur-xl border border-white/10': {},
        },
        '.text-gradient': {
          '@apply bg-clip-text text-transparent': {},
        },
      };
      addUtilities(newUtilities);
    }),
  ],
};
