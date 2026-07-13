/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f4effb",
          100: "#e6d9f5",
          200: "#cdb3eb",
          300: "#ac85dd",
          400: "#8c5ecf",
          500: "#6739b7",
          600: "#5a2ea3",
          700: "#4a2586",
          800: "#3b1d6b",
          900: "#2c1550",
        },
        ink: {
          900: "#161821",
          700: "#3a3d4a",
          500: "#6b6f7f",
          300: "#a6a9b5",
        },
        surface: "#f7f7fb",
        success: "#1a9e5c",
        warning: "#b9770e",
        danger: "#c0392b",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(22,24,33,0.06), 0 4px 16px rgba(22,24,33,0.06)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [],
};
