'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

const PUBLIC_ROUTES = [
    '/',
    '/courses',
    '/validate',
    '/certificates',
    '/about',
    '/contact',
    '/faq',
    '/privacy',
    '/terms',
];

export const LayoutWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const pathname = usePathname();
    
    // Si el pathname no está disponible aún (SSR), mostramos por defecto solo el contenido
    if (!pathname) return <>{children}</>;

    // 1. Verificar si es una ruta que DEBE ocultar el Navbar/Footer (Dashboard, Admin, Auth)
    const isAuthRoute = pathname.startsWith('/login') || 
                        pathname.startsWith('/register') || 
                        pathname.startsWith('/forgot-password') || 
                        pathname.startsWith('/reset-password');
                        
    const isDashboardRoute = pathname.startsWith('/dashboard') || 
                             pathname.startsWith('/admin');

    // Si es una de estas rutas, retornamos temprano SIN Navbar ni Footer
    if (isAuthRoute || isDashboardRoute) {
        return <>{children}</>;
    }

    // 2. Para el resto de rutas, verificamos si es una ruta pública permitida
    const isPublicRoute = PUBLIC_ROUTES.some(route => {
        if (route === '/') return pathname === '/';
        return pathname === route || pathname.startsWith(route + '/');
    });

    // Si NO es una ruta pública (por ejemplo, una página 404 o ruta no definida), 
    // también podríamos optar por no mostrar el Navbar/Footer o mostrarlo por defecto.
    // En este caso, mantendremos la lógica de solo mostrar en rutas públicas.
    if (!isPublicRoute) {
        return <>{children}</>;
    }

    return (
        <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-grow">
                {children}
            </main>
            <Footer />
        </div>
    );
};
