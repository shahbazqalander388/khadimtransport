/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#061326',
          900: '#0B1F3A',
          800: '#102A4C',
          700: '#193C6A',
          600: '#24528D',
          100: '#E8EFF8',
          50: '#F2F6FB',
        },
        brand: {
          amber: '#F59E0B',
          orange: '#EA580C',
          whatsapp: '#25D366',
          whatsappDark: '#16A34A',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        arabic: ['Cairo', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 30px -10px rgba(11, 31, 58, 0.12)',
        card: '0 4px 20px -4px rgba(11, 31, 58, 0.08)',
        lift: '0 16px 40px -12px rgba(11, 31, 58, 0.18)',
      },
    },
  },
  plugins: [],
};
