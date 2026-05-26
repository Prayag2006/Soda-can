
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          cream: '#F4EFEA',
          charcoal: '#1E1E22',
          gold: '#C59B27',
          blue: '#4E7DA6',
          coral: '#D84B20',
          mint: '#4FA486',
        }
      },
      fontFamily: {
        heading: ['"Outfit"', '"Montserrat"', 'sans-serif'],
        accent: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['"Inter"', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
