'use client';

import React, { useEffect, useState } from 'react';
import { useTheme } from '@/context/ThemeContext';
import { Sun, Moon } from 'lucide-react';
import { cn } from '@/utils/helpers';

interface ThemeToggleProps {
    className?: string;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ className }) => {
    const { theme, toggleTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    // Evitar errores de hidratación
    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return (
            <div className={cn("w-16 h-9 rounded-full bg-gray-100 dark:bg-gray-800 animate-pulse", className)} />
        );
    }

    return (
        <button
            onClick={toggleTheme}
            className={cn(
                'group relative flex items-center w-16 h-9 rounded-full transition-all duration-500 p-1',
                theme === 'dark' 
                    ? 'bg-navy-800 border-blue-500/30 shadow-[inset_0_2px_4px_rgba(0,0,0,0.3)]' 
                    : 'bg-blue-50 border-blue-200 shadow-[inset_0_2px_4px_rgba(0,0,0,0.05)]',
                'border focus:outline-none focus:ring-2 focus:ring-blue-500/40',
                className
            )}
            aria-label={theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
        >
            {/* Background elements (Stars for dark mode) */}
            <div className="absolute inset-0 overflow-hidden rounded-full pointer-events-none">
                <div className={cn(
                    "absolute inset-0 transition-opacity duration-700",
                    theme === 'dark' ? "opacity-100" : "opacity-0"
                )}>
                    <div className="absolute top-2 left-4 w-0.5 h-0.5 bg-white rounded-full opacity-60 animate-pulse"></div>
                    <div className="absolute top-5 left-6 w-0.5 h-0.5 bg-white rounded-full opacity-40"></div>
                    <div className="absolute top-3 left-3 w-0.5 h-0.5 bg-white rounded-full opacity-50 animate-pulse-slow"></div>
                </div>
            </div>

            {/* The sliding circle */}
            <div className={cn(
                'relative w-7 h-7 rounded-full transition-all duration-500 ease-in-out transform flex items-center justify-center shadow-lg',
                theme === 'dark' 
                    ? 'translate-x-7 bg-navy-950 text-blue-400 rotate-[360deg]' 
                    : 'translate-x-0 bg-white text-yellow-500 rotate-0'
            )}>
                {theme === 'light' ? (
                    <Sun className="w-4 h-4" />
                ) : (
                    <Moon className="w-4 h-4" />
                )}
            </div>
            
            {/* Background Icons (Inactive states) */}
            <div className="absolute flex justify-between w-full px-2.5 pointer-events-none">
                <Sun className={cn(
                    "w-3.5 h-3.5 transition-all duration-500", 
                    theme === 'light' ? "opacity-0 scale-50" : "opacity-20 text-blue-300"
                )} />
                <Moon className={cn(
                    "w-3.5 h-3.5 transition-all duration-500", 
                    theme === 'dark' ? "opacity-0 scale-50" : "opacity-20 text-navy-700"
                )} />
            </div>
        </button>
    );
};

ThemeToggle.displayName = 'ThemeToggle';
