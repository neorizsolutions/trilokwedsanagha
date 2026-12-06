/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          light: 'var(--color-secondary-light, #f9e596)',
          DEFAULT: 'var(--color-secondary, #d4af37)',
          dark: 'var(--color-secondary-dark, #aa8c2c)',
        },
        maroon: {
          light: 'var(--color-primary-light, #a34a4a)',
          DEFAULT: 'var(--color-primary, #800000)',
          dark: 'var(--color-primary-dark, #5a0000)',
        },
        cream: {
          light: 'var(--color-bg-light, #fffdf5)',
          DEFAULT: 'var(--color-bg, #fdfbf7)',
          dark: 'var(--color-bg-dark, #f0ebd8)',
        },
      },
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
    },
  },
  plugins: [],
}
