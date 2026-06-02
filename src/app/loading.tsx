'use client';

import React from 'react';

export default function Loading() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-white dark:bg-navy-950 transition-colors duration-500">
            <div className="relative">
                {/* Efecto de resplandor de fondo */}
                <div className="absolute inset-0 bg-primary-500/20 blur-3xl rounded-full scale-150 animate-pulse"></div>
                
                <div className="relative flex flex-col items-center">
                    <div className="relative w-24 h-24 mb-8">
                        {/* Círculo externo */}
                        <div className="absolute inset-0 border-4 border-gray-100 dark:border-navy-800 rounded-full"></div>
                        
                        {/* Spinner animado */}
                        <div className="absolute inset-0 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
                        
                        {/* Logo o elemento central (opcional, aquí usamos un punto dinámico) */}
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-2 h-2 bg-primary-500 rounded-full animate-ping"></div>
                        </div>
                    </div>
                    
                    <div className="space-y-2 text-center">
                        <h2 className="text-xl font-black text-navy-700 dark:text-white uppercase tracking-[0.3em] leading-none">SEDIMCORP</h2>
                        <div className="flex items-center justify-center gap-1">
                            <span className="w-1 h-1 bg-primary-500 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                            <span className="w-1 h-1 bg-primary-500 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                            <span className="w-1 h-1 bg-primary-500 rounded-full animate-bounce"></span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
