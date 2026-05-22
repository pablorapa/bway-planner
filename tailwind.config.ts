import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/**/*.{js,ts,jsx,tsx}',
    './app/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#FAFAFA',
        foreground: '#18181B',
        surface: '#FFFFFF',
        primary: {
          DEFAULT: '#DC2626',
          foreground: '#FFFFFF',
        },
        confirmed: {
          DEFAULT: '#16A34A',
          light: '#DCFCE7',
        },
        pending: {
          DEFAULT: '#D97706',
          light: '#FEF3C7',
        },
        muted: {
          DEFAULT: '#71717A',
          foreground: '#F4F4F5',
        },
        border: '#E4E4E7',
        'slot-matinee': { DEFAULT: '#16A34A', light: '#DCFCE7' },
        'slot-pre-evening': { DEFAULT: '#D97706', light: '#FEF3C7' },
        'slot-evening': { DEFAULT: '#2563EB', light: '#DBEAFE' },
      },
    },
  },
  plugins: [],
};

export default config;
