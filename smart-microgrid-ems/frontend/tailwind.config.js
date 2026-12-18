/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          800: '#0F172A',
          900: '#0B1120',
          950: '#070C16',
        },
        energy: {
          solar: '#10B981',
          battery: '#3B82F6',
          grid: '#F59E0B',
          alert: '#EF4444',
        }
      }
    },
  },
  plugins: [],
}
