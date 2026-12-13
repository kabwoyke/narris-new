/** Narris International: Tailwind config holding the brand tokens. */
/** @type {import('tailwindcss').Config} */
export default {
  // Class names also live inside JS template strings (components.js, hero.js), so scan js/ too.
  content: ['./*.html', './js/**/*.js'],
  theme: {
    extend: {
      colors: {
        // Brand palette from the client's identity board (rebrand): Yellow, Black, Red.
        sun: { DEFAULT: '#FFE500', 300: '#FFEE5C' },
        ink: {
          DEFAULT: '#000000',
          950: '#000000',
          900: '#0a0a0a',
          800: '#000000',
          700: '#1c1c1c',
          600: '#2e2e2e', // small headings on light and yellow grounds
          300: '#a8a8a8', // muted text on black, AA
          200: '#d6d6d6',
        },
        signal: {
          DEFAULT: '#EF252B', // brand red: shapes and accents
          600: '#D71920',     // buttons and error text: white on this passes WCAG AA
        },
        // Neutral off-white (the board's palette panel), for quiet sections.
        paper: { DEFAULT: '#F4F1EC', 50: '#FAF8F5', 200: '#F4F1EC', 300: '#E6E1D9' },
      },
      fontFamily: {
        // Identity board: "Inter (or similar)". Class name `font-serif` is kept for headlines so markup stays unchanged.
        serif: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      // Square corners to echo the logo blocks (buttons stay pill-shaped via rounded-full).
      borderRadius: { lg: '0.25rem', xl: '0.25rem', '2xl': '0.375rem', '3xl': '0.5rem' },
      maxWidth: { prose2: '38rem' },
      letterSpacing: { widest2: '0.22em' },
      transitionTimingFunction: { calm: 'cubic-bezier(.22,.61,.36,1)' },
    },
  },
  plugins: [],
};
