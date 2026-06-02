import type { Config } from 'tailwindcss';

const config: Config = {
    darkMode: 'class',
    content: [
        './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
        './src/components/**/*.{js,ts,jsx,tsx,mdx}',
        './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            colors: {
                // Paleta de colores SEDIMCORP - REFINADO
                primary: {
                    50: '#f0f7ff',
                    100: '#e0effe',
                    200: '#bae0fd',
                    300: '#7cc4fb',
                    400: '#38a4f8',
                    500: '#0e87eb', // Azul Eléctrico SEDIM
                    600: '#0269ca',
                    700: '#0354a5',
                    800: '#074787',
                    900: '#0c3d6f',
                    DEFAULT: '#0354a5',
                },
                navy: {
                    50: '#f4f6f8',
                    100: '#e8ebf0',
                    200: '#c5cedb',
                    300: '#a1b0c5',
                    400: '#5c769a',
                    500: '#3e567a',
                    600: '#314360',
                    700: '#233045', // Navy Principal
                    800: '#1a2332',
                    900: '#111721',
                    950: '#0a0d14',
                    DEFAULT: '#233045',
                },
                secondary: {
                    50: '#f4f6f8',
                    100: '#e8ebf0',
                    200: '#c5cedb',
                    300: '#a1b0c5',
                    400: '#5c769a',
                    500: '#3e567a',
                    600: '#314360',
                    700: '#233045', // Navy Principal
                    800: '#1a2332',
                    900: '#111721',
                    950: '#0a0d14',
                    DEFAULT: '#233045',
                },
                accent: {
                    50: '#fff9eb',
                    100: '#ffefc7',
                    200: '#ffde8a',
                    300: '#ffcc4d',
                    400: '#ffb71a',
                    500: '#f59e0b',
                    600: '#d97706',
                    700: '#b45309',
                    800: '#92400e',
                    900: '#78350f',
                    DEFAULT: '#f59e0b',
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
                'float': 'float 6s ease-in-out infinite',
                'bounce-slow': 'bounce 3s infinite',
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
                },
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-20px)' },
                }
            },
            backgroundImage: {
                'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
                'gradient-primary': 'linear-gradient(135deg, #233045 0%, #0e87eb 100%)',
                'gradient-secondary': 'linear-gradient(135deg, #0e87eb 0%, #233045 100%)',
                'gradient-navy': 'linear-gradient(135deg, #0a0d14 0%, #1a2332 50%, #233045 100%)',
            },
        },
    },
    plugins: [],
};

export default config;
