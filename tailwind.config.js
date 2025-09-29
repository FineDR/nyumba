/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./App.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#1E40AF",   // blue-800
        secondary: "#9333EA", // purple-600
        accent: "#F59E0B",    // amber-500
        background: "#F9FAFB", // gray-50
        text: "#111827",       // gray-900
      },
    },
  },
  plugins: [],
}
