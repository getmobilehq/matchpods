import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Faith-inspired color palette
        primary: {
          50: '#f0f7ff',
          100: '#e0effe',
          200: '#b9dffd',
          300: '#7cc4fa',
          400: '#36a5f5',
          500: '#0c8ce6',
          600: '#006fc4',
          700: '#01579f',
          800: '#064a83',
          900: '#0b3d6d',
        },
        secondary: {
          50: '#fdfcf9',
          100: '#faf6ed',
          200: '#f2e8d4',
          300: '#e8d5b1',
          400: '#dbb983',
          500: '#d2a15d',
          600: '#c58a51',
          700: '#a56f44',
          800: '#865a3d',
          900: '#6e4b34',
        },
        accent: {
          50: '#fef5ee',
          100: '#fde9d7',
          200: '#fbd0ad',
          300: '#f7af79',
          400: '#f28343',
          500: '#ee621e',
          600: '#df4814',
          700: '#b93513',
          800: '#932c18',
          900: '#772716',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-playfair)', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
  ],
}

export default config
