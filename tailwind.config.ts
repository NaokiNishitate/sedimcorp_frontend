import type { Config } from 'tailwindcss';

const config: Config = {
    content: [
        './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
        './src/components/**/*.{js,ts,jsx,tsx,mdx}',
        './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            colors: {
                // Paleta de colores SEDIMCORP - BASADA EN PROYECTO DE REFERENCIA
                primary: {
                    50: '#f0f4f8',
                    100: '#d9e2ec',
                    200: '#bcccdc',
                    300: '#9fb3c8',
                    400: '#829ab1',
                    500: '#4375b9', // Azul brillante (Acento)
                    600: '#3a4d6f', // Navy Medio
                    700: '#2c3c5f', // Navy Oscuro (Principal)
                    800: '#1e293b',
                    900: '#0f172a',
                    DEFAULT: '#2c3c5f',
                },
                secondary: {
                    50: '#eef2f8',
                    100: '#dde5f1',
                    200: '#bbcbe3',
                    300: '#99b1d5',
                    400: '#7797c7',
                    500: '#557db9', // Azul marino claro
                    600: '#446494',
                    700: '#334b6f',
                    800: '#22324a',
                    900: '#111925',
                    DEFAULT: '#557db9',
                },
                navy: {
                    50: '#f0f4f8',
                    100: '#d9e2ec',
                    200: '#bcccdc',
                    300: '#9fb3c8',
                    400: '#829ab1',
                    500: '#4375b9', // Azul brillante (Referencia)
                    600: '#3a4d6f', // Navy Medio (Referencia)
                    700: '#2c3c5f', // Navy Oscuro (Referencia)
                    800: '#1e293b',
                    900: '#0f172a',
                    DEFAULT: '#2c3c5f',
                },
                dark: {
                    100: '#1e293b',
                    200: '#0f172a',
                    300: '#0a0f1c',
                    400: '#060912',
                    500: '#03050a',
                },
                accent: {
                    50: '#fff5e6',
                    100: '#ffebcc',
                    200: '#ffd799',
                    300: '#ffc366',
                    400: '#ffaf33',
                    500: '#ff9b00',
                    600: '#cc7c00',
                    700: '#995d00',
                    800: '#663e00',
                    900: '#331f00',
                    DEFAULT: '#ff9b00',
                },
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                display: ['Poppins', 'Inter', 'system-ui', 'sans-serif'],
            },
            animation: {
                'fade-in': 'fadeIn 0.8s ease-out forwards',
                'slide-up': 'slideUp 0.6s ease-out forwards',
                'slide-down': 'slideDown 0.6s ease-out forwards',
                'scale-up': 'scaleUp 0.4s ease-out forwards',
                'spin-slow': 'spin 3s linear infinite',
                'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'pulse-soft': 'pulseSoft 4s ease-in-out infinite',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                slideUp: {
                    '0%': { transform: 'translateY(30px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                },
                slideDown: {
                    '0%': { transform: 'translateY(-30px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                },
                scaleUp: {
                    '0%': { transform: 'scale(0.9)', opacity: '0' },
                    '100%': { transform: 'scale(1)', opacity: '1' },
                },
                pulseSoft: {
                    '0%, 100%': { opacity: '0.2' },
                    '50%': { opacity: '0.4' },
                }
            },
            backgroundImage: {
                'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
                'gradient-primary': 'linear-gradient(135deg, #2c3c5f 0%, #3a4d6f 50%, #4375b9 100%)',
                'gradient-secondary': 'linear-gradient(135deg, #4375b9 0%, #2c3c5f 100%)',
                'gradient-navy': 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #2c3c5f 100%)',
                'gradient-ref': 'linear-gradient(to bottom right, #2c3c5f, #3a4d6f, #4375b9)',
            },
        },
    },
    plugins: [],
};

export default config;
