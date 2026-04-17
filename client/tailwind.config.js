/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ["Segoe UI", "Roboto", "sans-serif"],
        code: ["source-code-pro", "Menlo", "monospace"],
      },
    },
  },
  plugins: [],
}