import type { Config } from 'tailwindcss'

export default {
  content: [
    './app/components/**/*.{vue,js,ts}',
    './app/layouts/**/*.vue',
    './app/pages/**/*.vue',
    './app/app.vue',
  ],
  theme: {
    extend: {
      colors: {
        olive: {
          50: '#f7f8f3',
          100: '#eef0e6',
          200: '#dde1cc',
          300: '#c3c9a5',
          400: '#a5ac7b',
          500: '#8a935c',
          600: '#6e7648',
          700: '#4B5320',
          800: '#3d4319',
          900: '#333815',
        },
        terra: {
          50: '#fdf5ef',
          100: '#fce9d9',
          200: '#f8cfb0',
          300: '#f3af7d',
          400: '#ed8a4a',
          500: '#CC6B3A',
          600: '#b85a2e',
          700: '#994527',
          800: '#7a3924',
          900: '#643120',
        },
      },
      fontFamily: {
        heading: ['Josefin Sans', 'system-ui', 'sans-serif'],
        body: ['Cabin', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
} satisfies Config
