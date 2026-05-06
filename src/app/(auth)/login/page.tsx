'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { LoginForm } from '@/components/forms/LoginForm';
import { Card, CardContent } from '@/components/ui/Card';
import { Shield, X } from 'lucide-react';

export default function LoginPage() {
    const router = useRouter();
    const { login, isLoading, isAuthenticated, user } = useAuth();
    const [error, setError] = useState<string | null>(null);

    // Redirigir si ya está autenticado
    React.useEffect(() => {
        if (isAuthenticated && user) {
            if (user.user_type === 'ADMIN' || user.user_type === 'STAFF') {
                router.push('/admin');
            } else {
                router.push('/dashboard');
            }
        }
    }, [isAuthenticated, user, router]);

    const handleSubmit = async (data: { email: string; password: string }) => {
        setError(null);
        try {
            await login(data.email, data.password);
            // Redirección manejada por el contexto
        } catch (err: any) {
            setError(err.response?.data?.error || 'Error al iniciar sesión');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-primary py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full relative">
                {/* Botón para salir/cerrar */}
                <Link
                    href="/"
                    className="absolute -top-12 right-0 p-2 text-white/70 hover:text-white transition-colors flex items-center gap-2 text-sm"
                >
                    <span>Cancelar</span>
                    <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-sm">
                        <X className="w-5 h-5" />
                    </div>
                </Link>

                {/* Logo */}
                <div className="text-center mb-8">
                    <div className="flex justify-center mb-4">
                        <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                            <Shield className="w-8 h-8 text-white" />
                        </div>
                    </div>
                    <h1 className="text-3xl font-bold text-white">SEDIMCORP</h1>
                    <p className="text-white/80 mt-2">Plataforma de Certificación Digital</p>
                </div>

                {/* Formulario */}
                <Card className="shadow-2xl">
                    <CardContent className="p-8">
                        <LoginForm onSubmit={handleSubmit} isLoading={isLoading} error={error} />
                    </CardContent>
                </Card>

                {/* Enlaces adicionales */}
                <div className="text-center mt-6">
                    <Link href="/" className="text-white/70 hover:text-white text-sm">
                        ← Volver al inicio
                    </Link>
                </div>
            </div>
        </div>
    );
}
