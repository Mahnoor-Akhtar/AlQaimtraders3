/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0B2A63',
          deep: '#061D49',
        },
        gold: {
          DEFAULT: '#D99A16',
          bright: '#F2B52B',
        },
        surface: {
          light: '#F7F9FC',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        navbar: '0 10px 35px rgba(6, 29, 73, 0.08)',
        'navbar-scrolled': '0 14px 40px rgba(6, 29, 73, 0.14)',
        strip: '0 16px 44px rgba(6, 29, 73, 0.10)',
        gold: '0 8px 22px rgba(217, 154, 22, 0.34)',
        'gold-hover': '0 12px 28px rgba(217, 154, 22, 0.45)',
      },
    },
  },
  plugins: [],
};
