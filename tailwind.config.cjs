/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primaryBlue: '#1877F2',      // Instagram style blue
        secondaryBlue: '#1DA1F2',    // Lighter accent blue
        ildamBlue: '#049DE5',        // Optional - existing colors
        ildamBlueDark: '#02639A',    // Optional - existing colors
      },
    },
  },
  plugins: [],
};
