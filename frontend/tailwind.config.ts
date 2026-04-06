import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          green: '#006A4E',
          gold: '#C3A76A'
        }
      },
      boxShadow: {
        premium: '0 20px 60px rgba(0,0,0,0.15)'
      }
    },
  },
  plugins: [],
};

export default config;
