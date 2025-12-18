/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'chatgpt-gray': '#ffffff',
        'chatgpt-dark': '#f7f7f8',
        'chatgpt-light-gray': '#f0f0f0',
        'chatgpt-border': '#e5e5e5',
      },
    },
  },
  plugins: [],
}

