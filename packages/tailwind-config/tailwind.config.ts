import type { Config } from 'tailwindcss/types/config';

export default {
  theme: {
    extend: {
      colors: {
        primary: '#2C6EAF',
        secondary: '#7D5BA6',
        accent: '#F27C38',
        'neutral-light': '#F4F4F9',
        'neutral-dark': '#2B2B2B',
      },
    },
  },
  plugins: [],
} as Omit<Config, 'content'>;
