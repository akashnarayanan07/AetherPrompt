export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'space-grotesk': ['Space Grotesk', 'sans-serif'],
        'inter': ['Inter', 'sans-serif'],
      },
      colors: {
        'nebula-dark': '#020205',
        'nebula-indigo': '#4F46E5',
        'nebula-violet': '#7C3AED',
      },
      backdropBlur: {
        'xl': '12px',
      },
      boxShadow: {
        'glass': '0 8px 32px rgba(79, 70, 229, 0.1)',
        'glass-lg': '0 8px 32px rgba(79, 70, 229, 0.15)',
        'neon': '0 0 30px rgba(124, 58, 237, 0.4)',
      },
      animation: {
        'shimmer': 'shimmer 3s infinite',
        'gradient-shift': 'gradientShift 15s ease infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        shimmer: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        },
        gradientShift: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
}
