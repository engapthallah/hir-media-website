/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#AF4700',
          hover: '#D96208',
        },
        surface: {
          dark: '#2E1300',
          card: '#1C0B00',
        },
        bgDark: '#120700',
        sand: '#F5EBE6',
        taupe: '#B8A399',
      },
      fontFamily: {
        display: ['Bebas Neue', 'Impact', 'sans-serif'],
        body: ['Montserrat', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
