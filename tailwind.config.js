/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#EEF6FF',
          100: '#D9EAFF',
          200: '#B3D4FF',
          300: '#8CBEFF',
          400: '#66A8FF',
          500: '#3F92FF',
          600: '#1F7AF4',
          700: '#1660C1',
          800: '#0F458D',
          900: '#092B5A'
        }
      },
      boxShadow: {
        card: '0 10px 30px rgba(9,43,90,0.15)'
      }
    }
  },
  plugins: []
};
