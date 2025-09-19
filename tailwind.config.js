/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(210, 96%, 45%)',
        accent: 'hsl(280, 75%, 60%)',
        bg: 'hsl(214, 20%, 98%)',
        surface: 'hsl(0, 0%, 100%)',
        text: 'hsl(210, 10%, 15%)',
        muted: 'hsl(210, 10%, 50%)',
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(210, 10%, 10%, 0.1)',
      },
    },
  },
  plugins: [],
}