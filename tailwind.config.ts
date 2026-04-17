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
                // Paleta de colores SEDIMCORP - BASADA EN AZULES
                primary: {
                    50: '#e6f0ff',
                    100: '#cce1ff',
                    200: '#99c3ff',
                    300: '#66a5ff',
                    400: '#3387ff',
                    500: '#0069ff', // Azul vibrante principal
                    600: '#0054cc',
                    700: '#004099',
                    800: '#002b66',
                    900: '#001533',
                    DEFAULT: '#0069ff',
                },
                secondary: {
                    50: '#e8eeff',
                    100: '#d1ddff',
                    200: '#a3bbff',
                    300: '#7599ff',
                    400: '#4777ff',
                    500: '#1a55ff', // Azul secundario
                    600: '#1544cc',
                    700: '#103399',
                    800: '#0a2266',
                    900: '#051133',
                    DEFAULT: '#1a55ff',
                },
                navy: {
                    50: '#eef2f8',
                    100: '#dde5f1',
                    200: '#bbcbe3',
                    300: '#99b1d5',
                    400: '#7797c7',
                    500: '#557db9', // Azul marino claro
                    600: '#446494',
                    700: '#334b6f',
                    800: '#22324a',
                    900: '#111925', // Azul marino oscuro
                    DEFAULT: '#557db9',
                },
                dark: {
                    100: '#1e293b',  // Azul pizarra claro
                    200: '#0f172a',  // Azul pizarra
                    300: '#0a0f1c',  // Azul pizarra oscuro
                    400: '#060912',  // Casi negro azulado
                    500: '#03050a',  // Negro azulado
                },
                accent: {
                    50: '#fff5e6',
                    100: '#ffebcc',
                    200: '#ffd799',
                    300: '#ffc366',
                    400: '#ffaf33',
                    500: '#ff9b00', // Naranja/accento
                    600: '#cc7c00',
                    700: '#995d00',
                    800: '#663e00',
                    900: '#331f00',
                    DEFAULT: '#ff9b00',
                },
                ocean: {
                    50: '#e6f7fa',
                    100: '#cceff5',
                    200: '#99dfeb',
                    300: '#66cfe1',
                    400: '#33bfd7',
                    500: '#00afcd', // Azul turquesa
                    600: '#008ca4',
                    700: '#00697b',
                    800: '#004652',
                    900: '#002329',
                    DEFAULT: '#00afcd',
                },
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                display: ['Poppins', 'Inter', 'system-ui', 'sans-serif'],
            },
            animation: {
                'fade-in': 'fadeIn 0.5s ease-in-out',
                'slide-up': 'slideUp 0.3s ease-out',
                'slide-down': 'slideDown 0.3s ease-out',
                'scale-up': 'scaleUp 0.2s ease-out',
                'spin-slow': 'spin 3s linear infinite',
                'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                slideUp: {
                    '0%': { transform: 'translateY(20px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                },
                slideDown: {
                    '0%': { transform: 'translateY(-20px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                },
                scaleUp: {
                    '0%': { transform: 'scale(0.95)', opacity: '0' },
                    '100%': { transform: 'scale(1)', opacity: '1' },
                },
            },
            backgroundImage: {
                'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
                'gradient-primary': 'linear-gradient(135deg, #0069ff 0%, #1a55ff 50%, #557db9 100%)',
                'gradient-secondary': 'linear-gradient(135deg, #1a55ff 0%, #0069ff 100%)',
                'gradient-navy': 'linear-gradient(135deg, #111925 0%, #22324a 50%, #334b6f 100%)',
                'gradient-ocean': 'linear-gradient(135deg, #00afcd 0%, #0069ff 100%)',
            },
        },
    },
    plugins: [],
};

export default config;
