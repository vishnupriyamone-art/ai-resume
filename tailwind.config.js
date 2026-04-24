/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          purple: '#7c3aed',
          blue: '#2563eb',
          teal: '#0ea5e9',
          green: '#10b981',
        },
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(135deg, #7c3aed, #2563eb)',
        'gradient-hero': 'linear-gradient(135deg, #a78bfa, #38bdf8, #34d399)',
      },
    },
  },
  plugins: [],
}
