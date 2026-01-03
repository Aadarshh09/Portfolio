/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./.vscode/index.html",
    "./**/*.{js,ts,jsx,tsx}",
    "./js/**/*.{js,ts,jsx,tsx}",
    "!./node_modules/**",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}