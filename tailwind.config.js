// Brand green. It is also exposed as `blue` so that existing `blue-*` classes across
// the app pick up the new palette without editing every page.
const brand = {
  50: '#eef7f3', 100: '#d5ebe2', 200: '#add7c6', 300: '#7bbca4', 400: '#489c80',
  500: '#1f6f57', 600: '#195b48', 700: '#15493a', 800: '#11392e', 900: '#0c2821',
};

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand,
        blue: brand,
        accent: { 50: '#fdf3ec', 100: '#fae2d1', 300: '#f0b48a', 500: '#d9733a', 600: '#b45522', 700: '#94441b' },
        sand: { 50: '#faf7f2', 100: '#f3ede3', 200: '#e8dfd0' },
        ink: '#17211d',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        display: ['Fraunces', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}
