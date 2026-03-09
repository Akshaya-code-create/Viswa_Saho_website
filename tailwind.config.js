/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: { 50: '#EFF6FF', 500: '#1E3A8A', 900: '#1E1B4B' },
        accent: { 500: '#10B981', 600: '#059669' },
        bg: { light: '#F8FAFC', glass: 'rgba(255,255,255,0.1)' }
      },
      fontFamily: {
        'heading': ['Inter', 'Poppins', 'sans-serif'],
        'body': ['Inter', 'sans-serif']
      },
      backdropBlur: { xs: '4px' }
    }
  },
  plugins: []
}
