/** @type {import('tailwindcss').Config} */
module.exports = {
  // include all HTML files so classes in subfolders are picked up
  content: ["./*.html", "./**/*.html", "!./node_modules/**"],
  theme: {
    extend: {},
  },
  plugins: [],
};
