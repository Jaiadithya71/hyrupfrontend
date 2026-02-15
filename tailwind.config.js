/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "rgb(var(--background) / <alpha-value>)",
                foreground: "rgb(var(--foreground) / <alpha-value>)",
                accent: "rgb(var(--accent) / <alpha-value>)",
                highlight: "rgb(var(--highlight) / <alpha-value>)",
                border: "rgba(255, 255, 255, 0.1)", // Default border
            },
            fontFamily: {
                sans: ["var(--font-primary)", "sans-serif"],
                mono: ["var(--font-system)", "monospace"],
            },
            animation: {
                'blob': 'blob 7s infinite',
                'fade-in': 'fadeIn 0.5s ease-out',
                'spin-slow': 'spin-slow 25s linear infinite',
                'spin-reverse': 'spin-reverse 30s linear infinite',
                'float': 'float 6s ease-in-out infinite',
                'float-reverse': 'float-reverse 7s ease-in-out infinite',
                'pulse-slow': 'pulse-slow 4s ease-in-out infinite',
            },
            keyframes: {
                blob: {
                    '0%': { transform: 'translate(0px, 0px) scale(1)' },
                    '33%': { transform: 'translate(30px, -50px) scale(1.1)' },
                    '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
                    '100%': { transform: 'translate(0px, 0px) scale(1)' },
                },
                fadeIn: {
                    '0%': { opacity: '0', transform: 'translateY(10px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                'spin-slow': {
                    '0%': { transform: 'rotate(0deg)' },
                    '100%': { transform: 'rotate(360deg)' },
                },
                'spin-reverse': {
                    '0%': { transform: 'rotate(360deg)' },
                    '100%': { transform: 'rotate(0deg)' },
                },
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-15px)' },
                },
                'float-reverse': {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(15px)' },
                },
                'pulse-slow': {
                    '0%, 100%': { opacity: '0.06', transform: 'scale(1)' },
                    '50%': { opacity: '0.1', transform: 'scale(1.05)' },
                },
            },
        },
    },
    plugins: [],
}
