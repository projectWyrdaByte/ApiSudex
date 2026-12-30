/** @type {import('tailwindcss').Config} */

module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        'nunito': ['var(--font-nunito)', "sans-serif"],
        'volkron': ['var(--font-vollkorn)', "serif"]
      },
      colors: {
        'dark_purple': "#2B2C3D",
        'muted': "#565869",
        'honey': {
          light: '#FFF6DC',
          line: '#F0DDAA',
          DEFAULT: '#F5B301',
          dark: '#E09F00',
        },
      }
    },
  },
  plugins: [],
}
