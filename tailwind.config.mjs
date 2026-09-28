/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#AF4700',
          hover: '#D96208',
        },
        surface: {
          dark: 'var(--color-surface-dark)',
          card: 'var(--color-surface-card)',
        },
        bgDark: 'var(--color-bg-dark)',
        sand: 'var(--color-text-light)',
        taupe: 'var(--color-text-muted)',
      },
      fontFamily: {
        display: ['Bebas Neue', 'Impact', 'sans-serif'],
        body: ['Montserrat', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
