/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}", // important to include all JS/JSX files
  ],
  theme: {
    extend: {
      colors: {
        primary: "#2563eb", // nice blue for buttons/links
        secondary: "#9333ea", // purple for highlights
      },
    },
  },
  plugins: [],
}
