/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#36B8B8',
        'primary-soft': '#E5F6F6',
        'bg-main': '#F8FAFD',
        'text-main': '#111827',
        'text-soft': '#6B7280',
        'accent-soft': '#FFE4D6',
        danger: '#EF4444',
      },
      borderRadius: {
        'card': '24px',
        'button': '999px',
      },
      boxShadow: {
        'soft-card': '0 8px 24px rgba(15,23,42,0.08)',
      },
      fontFamily: {
        sans: ['system-ui', '-apple-system', 'BlinkMacSystemFont', '"SF Pro"', '"Noto Sans HK"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
