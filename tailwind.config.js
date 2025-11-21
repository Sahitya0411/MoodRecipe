/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        light: {
          bg: '#ffffff',
          fg: '#111111',
          muted: '#777777',
          panel: '#f5f5f5',
          border: '#e5e5e5',
        },
        dark: {
          bg: '#0e0e0e',
          fg: '#f1f1f1',
          muted: '#a0a0a0',
          panel: '#161616',
          border: '#2a2a2a',
        }
      }
    },
  },
  plugins: [],
}
