import daisyui from "daisyui";

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      backgroundImage: {
        signUpBg: "linear-gradient(131deg, #0A1533 74.71%, #101A64 95.37%, #1F26D2 132.83%)",
        featureBtnBg: "linear-gradient(180deg, rgba(47,50,103,0.21612394957983194) 0%, rgba(16,26,96,1) 62%)",
        featureCardBg: "linear-gradient(180deg, rgba(47,50,103,1) 35%, rgba(23,32,98,0.7707457983193278) 59%, rgba(16,26,96,0.30575980392156865) 100%)"
      },

      boxShadow: {
        loginImgShadow: "-12px -11px 71px 0px rgba(18, 43, 117, 0.67), -8px -6px 15px 0px rgba(18, 43, 117, 0.58)",
        loginLineShadow: "2px 0px 4px #1F26D2",
      },

      dropShadow: {
        tubeLightShadow: "0 0 10px #fff, 0 0 40px #fff, 0 0 100px #fff"
      },

      fontFamily: {
        alata: "Alata",
      },

      textShadow: {
        sm: '0 1px 2px var(--tw-shadow-color)',
        DEFAULT: '0 2px 4px var(--tw-shadow-color)',
        lg: '0 8px 16px var(--tw-shadow-color)',
        tubeLightShadow: "0 0 10px #00abfa, 0 0 40px #00abfa, 0 0 100px #00abfa",
        
      },
    },
  },
  plugins: [daisyui],
};
