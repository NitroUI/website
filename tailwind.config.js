import nitroui from "@nitrobrain/ui/tailwind";

/** @type {import('tailwindcss').Config} */
export default {
  presets: [nitroui],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./node_modules/@nitrobrain/ui/dist/**/*.{js,mjs,cjs}",
  ],
};
