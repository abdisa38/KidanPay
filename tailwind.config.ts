import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        yellow: {
          400: '#FFD700', // KidanPay accent
          500: '#E6C200',
        },
        dark: {
          900: '#000000',
          800: '#111111',
          700: '#222222',
        }
      },
    },
  },
  plugins: [],
};
export default config;
