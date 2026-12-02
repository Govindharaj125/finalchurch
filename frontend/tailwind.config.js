/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // The church site's existing theme accent color (blue-gray skin)
        theme: {
          DEFAULT: '#3a5169',
          dark: '#2c3e50',
          darker2: '#27ae60',
          darker3: '#c0392b',
        },
      },
    },
  },
  plugins: [],
};
