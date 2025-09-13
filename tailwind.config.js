module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      keyframes: {
        "run-border": {
          "0%": {"clip-path": "inset(100% 0 0 0)"},
          "25%": {"clip-path": "inset(0 100% 0 0)"},
          "50%": {"clip-path": "inset(0 0 100% 0)"},
          "75%": {"clip-path": "inset(0 0 0 100%)"},
          "100%": {"clip-path": "inset(100% 0 0 0)"}
        }
      },
      animation: {
        "run-border": "run-border 3s ease-out infinite"
      }
    },
  },
  plugins: [],
};