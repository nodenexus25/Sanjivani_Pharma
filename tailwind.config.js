/** @type {import('tailwindcss').Config} */

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      fontFamily: {
        sans: ["Inter", "Segoe UI", "sans-serif"],
        serif: ['"Cormorant Garamond"', "Georgia", "serif"],
      },
      colors: {
        canvas: "#F8F7F2",
        surface: "#ffffff",
        ink: "#2a2320",
        muted: "#6b605a",
        line: "#e8e1d5",
        cream: {
          50: "#FBFAF6",
          100: "#F8F7F2",
          200: "#F1EDE3",
          300: "#E8E1D3",
        },
        charcoal: {
          700: "#3a302b",
          800: "#2a2320",
          900: "#1a1613",
        },
        terracotta: {
          400: "#d8956a",
          500: "#c07a4f",
          600: "#a4603a",
        },
        sage: {
          400: "#8ea686",
          500: "#6d8a66",
          600: "#546f4f",
        },
        forest: {
          500: "#3d5a4a",
          600: "#2d4739",
          700: "#1f3429",
        },
        brand: {
          50: "#eef7fb",
          100: "#d9eef7",
          200: "#b7dceb",
          300: "#88c3da",
          400: "#56a2c2",
          500: "#2d84a6",
          600: "#186986",
          700: "#11526b",
          800: "#0b4a6e",
          900: "#0a3650",
          950: "#08273b",
        },
        accent: {
          400: "#d8956a",
          500: "#c07a4f",
          600: "#a4603a",
        },
      },
    },
  },
  plugins: [],
};
