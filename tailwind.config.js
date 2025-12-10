/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
  ],
  // theme: {
  //   screens: {
  //     sm: "640px",
  //     // => @media (min-width: 640px) { ... }

  //     md: "768px",
  //     // => @media (min-width: 768px) { ... }

  //     lg: "1024px",
  //   },
  //   extend: {},
  // },

  theme: {
    extend: {
      translate: {},
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      transformOrigin: {
        "custom-tr": "translate(-50%, -50%)",
      },
      colors: {
        "new-blue": "#187CC0",
        // "custom-orange": "#FE7237",
        "custom-orange": "#007CFA",
        textColor: "#453283",
        normalText: "#50606b",
        "custom-blue": "#122979",
        "custom-gray": "#8C9096",
        "custom-lightBlue": "#EFF7FF",
        "custom-lightgray": "#E7E8EC",
        "dark-blue": "#191637",
        "custom-baby-blue": "#92c0e9",
        "light-blue": "#449ae8",
      },
      fontFamily: {
        nunito: "'Nunito', sans-serif;",
      },
    },
  },

  plugins: [
    require('@tailwindcss/line-clamp')
  ],
};
