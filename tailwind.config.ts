import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Extracted from Squarespace site
        'baer-rose': '#C79288', // rgb(199, 146, 136) - primary brand color
        'baer-cream': '#E6E4E8', // rgb(230, 228, 232) - subtle background
      },
      fontFamily: {
        cormorant: ['"Cormorant Garamond"', 'serif'],
        sans: ['system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      aspectRatio: {
        'vertical': '3 / 4',
      },
      keyframes: {
        slideDown: {
          '0%': { 
            opacity: '0',
            transform: 'translateY(-10px)',
          },
          '100%': { 
            opacity: '1',
            transform: 'translateY(0)',
          },
        },
        slideUp: {
          '0%': { 
            opacity: '1',
            transform: 'translateY(0)',
          },
          '100%': { 
            opacity: '0',
            transform: 'translateY(-10px)',
          },
        },
      },
      animation: {
        slideDown: 'slideDown 0.3s ease-out forwards',
        slideUp: 'slideUp 0.3s ease-in forwards',
      },
    },
  },
  plugins: [],
};

export default config;
