/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-inter)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'var(--font-inter)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: '#520a5a',
        secondary: '#1e80f9',
        brand: {
          primary: '#520a5a',
          'primary-hover': '#6b2d75',
          'primary-light': '#a366ab',
          body: '#f8f7fa',
          border: '#d8cdd9',
          light: '#f5f0f6',
          dark: '#1a0820',
          link: '#1e80f9',
          text: '#334155',
          'text-dark': '#1a1a1a',
          'text-light': '#576c87',
        },
        dark: {
          DEFAULT: '#1a0820',
          100: '#2d2535',
          200: '#3d3348',
          300: '#576c87',
        },
        light: '#f8f7fa',
        accent: '#a366ab',
      },
      backgroundImage: {
        'cyber-gradient': 'linear-gradient(135deg, #520a5a, #6b2d75)',
        'brand-gradient': 'linear-gradient(135deg, #520a5a, #7c3f8a)',
      },
      keyframes: {
        gridMove: {
          '0%': { transform: 'perspective(1000px) rotateX(60deg) translateY(0)' },
          '100%': { transform: 'perspective(1000px) rotateX(60deg) translateY(50px)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'grid-move': 'gridMove 20s linear infinite',
        float: 'float 6s ease-in-out infinite',
        marquee: 'marquee 40s linear infinite',
      },
    },
  },
  plugins: [],
};
