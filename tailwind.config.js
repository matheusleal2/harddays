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
        background: '#fbf9fa',
        primary: {
          DEFAULT: '#974362',
          container: '#fe97b9',
        },
        surface: {
          DEFAULT: '#fbf9fa',
          bright: '#ffffff',
          container: {
            low: '#f4f3f5',
            DEFAULT: '#eeedef',
            highest: '#e2e2e5',
            lowest: '#ffffff',
          }
        },
        'on-surface': '#313335',
        'on-surface-variant': '#5e5f61',
        outline: {
          variant: '#b1b2b4',
        }
      },
      fontFamily: {
        sans: ['Manrope', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      borderRadius: {
        xl: '3rem',
        lg: '2rem',
        full: '9999px',
      },
      boxShadow: {
        ambient: '0 10px 40px -4px rgba(49, 51, 53, 0.06)',
      }
    },
  },
  plugins: [],
}
