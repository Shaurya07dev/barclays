/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                "primary": "var(--accent-color)",
                "background-light": "var(--bg-primary)",
                "background-dark": "#101622",
                "surface-dark": "#18202F",
            },
            fontFamily: {
                "display": ["Manrope", "sans-serif"],
                "sans": ["var(--font-family)", "sans-serif"],
            },
        },
    },
    plugins: [],
}
