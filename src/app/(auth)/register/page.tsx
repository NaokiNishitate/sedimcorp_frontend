'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { RegisterForm } from '@/components/forms/RegisterForm';
import { Card, CardContent } from '@/components/ui/Card';
import { UserPlus } from 'lucide-react';

export default function RegisterPage() {
    const router = useRouter();
    const { register, isLoading } = useAuth();
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (data: any) => {
        setError(null);
        try {
            await register(data);
            // Redirección manejada por el contexto
        } catch (err: any) {
            const errors = err.response?.data;
            if (errors?.email) setError(errors.email[0]);
            else if (errors?.document_number) setError(errors.document_number[0]);
            else if (errors?.password) setError(errors.password[0]);
            else setError('Error al registrar usuario');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-primary py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full">
                {/* Logo */}
                <div className="text-center mb-8">
                    <div className="flex justify-center mb-4">
                        <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                            <UserPlus className="w-8 h-8 text-white" />
                        </div>
                    </div>
                    <h1 className="text-3xl font-bold text-white">Crear Cuenta</h1>
                    <p className="text-white/80 mt-2">Regístrate para acceder a la plataforma</p>
                </div>

                {/* Formulario */}
                <Card className="shadow-2xl">
                    <CardContent className="p-8">
                        <RegisterForm onSubmit={handleSubmit} isLoading={isLoading} error={error} />
                    </CardContent>
                </Card>

                {/* Enlaces adicionales */}
                <div className="text-center mt-6">
                    <Link href="/login" className="text-white/70 hover:text-white text-sm">
                        ← ¿Ya tienes cuenta? Inicia sesión
                    </Link>
                </div>
            </div>
        </div>
    );
}
