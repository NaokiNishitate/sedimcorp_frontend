'use client';

import React, { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { Spinner } from '@/components/ui/Spinner';

interface ProtectedRouteProps {
    children: React.ReactNode;
    allowedRoles?: Array<'ADMIN' | 'STAFF' | 'INSTRUCTOR' | 'PARTICIPANT'>;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
    children,
    allowedRoles,
}) => {
    const { user, isAuthenticated, isLoading } = useAuth();
    const router = useRouter();
    const pathname = usePathname();

    useEffect(() => {
        if (!isLoading && !isAuthenticated) {
            router.push(`/login?redirect=${encodeURIComponent(pathname)}`);
        }
    }, [isLoading, isAuthenticated, router, pathname]);

    useEffect(() => {
        if (!isLoading && isAuthenticated && allowedRoles && user) {
            if (!allowedRoles.includes(user.user_type)) {
                // Redirigir según el rol real del usuario
                if (user.user_type === 'ADMIN' || user.user_type === 'STAFF') {
                    router.push('/admin');
                } else {
                    router.push('/dashboard');
                }
            }
        }
    }, [isLoading, isAuthenticated, user, allowedRoles, router]);

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <Spinner size="lg" />
            </div>
        );
    }

    // Mientras se verifica o si no tiene permiso, mostramos spinner en lugar de null (pantalla blanca)
    if (!isAuthenticated || (allowedRoles && user && !allowedRoles.includes(user.user_type))) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <Spinner size="lg" />
            </div>
        );
    }

    return <>{children}</>;
};

ProtectedRoute.displayName = 'ProtectedRoute';
