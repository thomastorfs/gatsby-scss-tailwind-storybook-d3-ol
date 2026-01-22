/**
 * Tailwind CSS Configuration
 * 
 * This config uses design-tokens.js as the single source of truth
 * for all design system values.
 */

const tokens = require('./design-tokens.js');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
    './gatsby-*.js',
  ],
  
  theme: {
    // Extend the default theme with our tokens
    extend: {
      // Add our custom colors (keeps defaults like white, black, etc.)
      colors: tokens.colors,
      
      // Add custom spacing
      spacing: tokens.spacing,
      
      // Add font sizes
      fontSize: tokens.fontSize,
      
      // Add font weights
      fontWeight: tokens.fontWeight,
      
      // Add font families
      fontFamily: tokens.fontFamily,
      
      // Add border radius
      borderRadius: tokens.borderRadius,
      
      // Add box shadows
      boxShadow: tokens.boxShadow,
      
      // Custom transition durations from tokens
      transitionDuration: tokens.transition,
      
      // Custom z-index scale
      zIndex: tokens.zIndex,
      
      // Animation keyframes
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'slide-up': {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'spin-slow': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
      },
      
      // Animation utilities
      animation: {
        'fade-in': 'fade-in 200ms ease-out',
        'slide-up': 'slide-up 300ms ease-out',
        'spin-slow': 'spin-slow 2s linear infinite',
      },
    },
    
    // Override screens (breakpoints) completely
    screens: tokens.screens,
  },
  
  plugins: [],
};
