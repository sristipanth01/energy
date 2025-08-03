// tailwind.config.js
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // make sure your src folder is included
  ],
  theme: {
    extend: {
      keyframes: {
        horizontal: {
          "0%, 100%": { transform: "translateX(0)" },
          "50%": { transform: "translateX(20px)" },
        },
        vertical: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(20px)" },
        },
        diagonal: {
          "0%, 100%": { transform: "translate(0, 0)" },
          "50%": { transform: "translate(15px, 15px)" },
        },
      },
      animation: {
        horizontal: "horizontal 4s ease-in-out infinite",
        vertical: "vertical 5s ease-in-out infinite",
        diagonal: "diagonal 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
