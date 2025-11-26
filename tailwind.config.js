/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    // This path is crucial: it targets all .js, .ts, .jsx, and .tsx files inside 'src'
    "./src/**/*.{js,ts,jsx,tsx}", 
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}