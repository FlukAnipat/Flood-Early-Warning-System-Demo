/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          blue: '#1565C0',
          green: '#16a34a',
          orange: '#ea580c',
          red: '#dc2626',
        },
        water: {
          normal: '#2196F3',
          low: '#4CAF50',
          moderate: '#FFA000',
          high: '#FF9800',
          critical: '#F44336',
        }
      }
    },
  },
  plugins: [],
}
