
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ggreen: {
          600: "#007C5A",
          700: "#006B4E",
          800: "#005941"
        },
        accent: {
          100: "#FFF8E1",
          200: "#FCEABB",
          300: "#FAD96C"
        }
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'Roboto', 'Helvetica', 'Arial']
      },
      boxShadow: {
        card: "0 4px 10px rgba(0,0,0,0.05)"
      }
    },
  },
  plugins: [],
}
