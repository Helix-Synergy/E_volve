module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      keyframes: {
        'slide-left': {
          '0%': { opacity: 0, transform: 'translateX(-50px)' },
          '100%': { opacity: 1, transform: 'translateX(0)' },
        },
        'slide-right': {
          '0%': { opacity: 0, transform: 'translateX(50px)' },
          '100%': { opacity: 1, transform: 'translateX(0)' },
        },
        'fade-in': {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        },

        /* MARQUEE ANIMATION */
        marquee: {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(-100%)' },
        },

        /* ✅ NEW: MOBILE MENU SLIDE DOWN */
        'slide-down': {
          '0%': { opacity: 0, transform: 'translateY(-20px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },

        /* ✅ OPTIONAL: BACKDROP FADE */
        'fade-in-soft': {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        },
      },

      animation: {
        'slide-left': 'slide-left 0.8s ease-out forwards',
        'slide-right': 'slide-right 0.8s ease-out forwards',
        'fade-in': 'fade-in 1s ease-out forwards',

        /* MARQUEE */
        marquee: 'marquee 12s linear infinite',

        /* ✅ NEW MOBILE MENU */
        'slide-down': 'slide-down 0.3s ease-out',

        /* OPTIONAL */
        'fade-in-soft': 'fade-in-soft 0.3s ease-out',
      },
    },
  },
  plugins: [],
};