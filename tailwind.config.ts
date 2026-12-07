import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Columbia blue is 200, navy is 600.
        columbia: {
          50: '#eef6fb',
          100: '#dcedf6',
          200: '#B9D9EB',
          300: '#8fc0de',
          400: '#5a9cc7',
          500: '#2f6fa3',
          600: '#0B2D5B',
          700: '#082246',
          800: '#071c3a',
          900: '#05142a',
        },
      },
    },
  },
  plugins: [],
};

export default config;
