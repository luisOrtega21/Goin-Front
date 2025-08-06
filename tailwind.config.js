const colors = require("tailwindcss/colors")

module.exports = {
 
  purge: ['./pages/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class', // or 'media' or 'class'
  theme: {
    extend: {
      backgroundColor:{
        loginBtn:'#00AEEF',
        loginWithGoogle:'#A1238F',
        loginBtnHover:'#0580ad',
        loginWithGoogleHover:'#801b71',
        cancelBtn: '#E9340C',
        cancelBtnHover: '#C12E0E',
        goInDarkColor: '#6c409f',
      },
      colors:{
        "blue-goin": "#2970B6",
        "purple-goin": "#A13993",
        "blue-goin-hover":'#28629c'
      },
      fontFamily:{
        'nexa':['nexa_boldregular'],
      },
      spacing: {
        "850": "850px"
      },
      backgroundImage: {
        'logo': "url('/images/Layer2.png')",
       }
    },
  },
  variants: {
    extend: {},
  },
  plugins: [],
}