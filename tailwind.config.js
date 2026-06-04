/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Azul cielo → verde teal (extraído del logo)
        primary: {
          50:  '#EAF8FC',
          100: '#C6EDF6',
          200: '#8DD9EE',
          300: '#50C3E5',
          400: '#35B8D8', // azul cielo del logo (tono superior)
          500: '#37B2B1', // teal medio
          600: '#1D8FA8', // azul teal oscuro — botones principales
          700: '#176A7F',
          800: '#104D5E',
          900: '#0A3342',
        },
        // Verde teal-sage (tono inferior del logo)
        accent: {
          50:  '#E8F7F2',
          100: '#C4ECDF',
          200: '#87D8C0',
          300: '#4AC4A1',
          400: '#3BAD8A', // verde teal del logo (tono inferior)
          500: '#2E9172',
          600: '#23745C',
          700: '#1A5944',
          800: '#12402F',
          900: '#0A2A1F',
        },
        // Mantener gold como alias del accent para compatibilidad
        gold: {
          50:  '#E8F7F2',
          100: '#C4ECDF',
          200: '#87D8C0',
          300: '#4AC4A1',
          400: '#3BAD8A',
          500: '#2E9172',
          600: '#23745C',
          700: '#1A5944',
          800: '#12402F',
          900: '#0A2A1F',
        },
        cream: '#F0F9FA',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
      },
      backgroundImage: {
        'hero-pattern': "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
        'brand-gradient': 'linear-gradient(135deg, #35B8D8 0%, #37B2B1 50%, #3BAD8A 100%)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
      },
      keyframes: {
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        slideUp: { '0%': { transform: 'translateY(20px)', opacity: '0' }, '100%': { transform: 'translateY(0)', opacity: '1' } },
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
}
