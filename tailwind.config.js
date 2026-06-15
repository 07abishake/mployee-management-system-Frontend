/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],

  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        sm: "1rem",
        md: "2rem",
        lg: "3rem",
        xl: "4rem",
        "2xl": "5rem",
      },
    },

    extend: {
      screens: {
        xs: "375px",     // Mobile
        sm: "640px",     // Large Mobile
        md: "768px",     // Tablet
        lg: "1024px",    // Laptop
        xl: "1280px",    // Desktop
        "2xl": "1536px", // Large Desktop
        "3xl": "1920px", // Ultra Wide
      },

      maxWidth: {
        "8xl": "1440px",
      },

      fontFamily: {
        sans: ["Poppins", "sans-serif"],
      },
    },
  },

  plugins: [],
};