export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#081C33',
        muted: '#5C666E',
        deep: '#001725',
        bar: '#102A3E',
        paper: '#F6F6F5',
        mist: '#F2F2F0',
        gold: '#CDA45B',
        line: '#D1D6D9',
      },
      fontFamily: {
        serif: ['"Libre Baskerville"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
