module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'gold-base': '#b89563',
        'gold-hover': '#a67c4f',
      },
      screens: {
        'xs': '475px',
      },
    },
  },
  plugins: [],
};