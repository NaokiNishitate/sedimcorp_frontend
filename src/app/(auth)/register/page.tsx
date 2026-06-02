'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { useAuth } from '@/hooks/useAuth';
import { RegisterForm } from '@/components/forms/RegisterForm';
import { Card, CardContent } from '@/components/ui/Card';
import { ArrowLeft } from 'lucide-react';
import { ThemeToggle } from '@/components/ui/ThemeToggle';

export default function RegisterPage() {
    const router = useRouter();
    const { register: registerUser, isLoading, isAuthenticated, user } = useAuth();
    const [error, setError] = useState<string | null>(null);

    // Redirigir de forma segura si ya está autenticado
    useEffect(() => {
        if (isAuthenticated && user) {
            if (user.user_type === 'ADMIN' || user.user_type === 'STAFF') {
                router.push('/admin');
            } else {
                router.push('/dashboard');
            }
        }
    }, [isAuthenticated, user, router]);

    const handleSubmit = async (data: any) => {
        setError(null);
        try {
            // Sanitización previa para cumplir con el UserManager de Django
            const sanitizedData = {
                ...data,
                email: data.email.trim().toLowerCase(),
                document_number: data.document_number.trim()
            };
            
            await registerUser(sanitizedData);
        } catch (err: any) {
            console.error('Registration error:', err);
            const errors = err.response?.data;
            
            if (errors) {
                // Mapeo dinámico e inteligente de errores de Django Rest Framework
                if (typeof errors === 'object') {
                    const firstKey = Object.keys(errors)[0];
                    const firstError = errors[firstKey];
                    if (Array.isArray(firstError)) {
                        setError(`${firstKey.toUpperCase()}: ${firstError[0]}`);
                    } else if (typeof firstError === 'string') {
                        setError(firstError);
                    } else {
                        setError('Error en los datos del formulario');
                    }
                } else if (typeof errors === 'string') {
                    setError(errors);
                }
            } else {
                setError('Error de conexión con el servidor de registros');
            }
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-white dark:bg-navy-950 py-20 px-6 sm:px-10 lg:px-12 relative overflow-hidden transition-colors duration-500">
            <div className="absolute inset-0 z-0">
                <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary-600/10 dark:bg-primary-500/5 rounded-full blur-[140px]"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-accent-500/5 dark:bg-navy-800/20 rounded-full blur-[140px]"></div>
            </div>

            <div className="absolute top-10 left-6 right-6 flex justify-between items-center z-20">
                <Link href="/" className="flex items-center gap-3 px-6 py-3 bg-gray-50 dark:bg-navy-900 text-navy-700 dark:text-primary-400 rounded-2xl border transition-all shadow-xl group">
                    <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
                    <span className="font-black text-xs uppercase tracking-[0.2em]">Inicio</span>
                </Link>
                <ThemeToggle className="scale-110 shadow-2xl" />
            </div>

            <div className="max-w-2xl w-full relative z-10 animate-fade-in">
                <div className="text-center mb-14">
                    <div className="flex justify-center mb-10">
                        <div className="relative w-28 h-28 p-6 bg-white dark:bg-navy-900 rounded-[32px] shadow-2xl border transform rotate-3 hover:rotate-0 transition-all duration-500">
                            <Image src="/images/logo.png" alt="SEDIMCORP" fill className="object-contain p-4" priority />
                        </div>
                    </div>
                    <h1 className="text-6xl font-black text-navy-700 dark:text-white tracking-tighter uppercase">Crea tu cuenta</h1>
                    <p className="text-gray-500 dark:text-gray-400 mt-4 text-xl font-medium uppercase tracking-widest text-xs">Únete a la excelencia profesional</p>
                </div>

                <Card className="rounded-[48px] shadow-2xl border overflow-hidden bg-white dark:bg-navy-900/80 backdrop-blur-xl transition-all duration-500">
                    <div className="h-3 bg-gradient-to-r from-primary-600 via-primary-500 to-accent-500"></div>
                    <CardContent className="p-12 sm:p-16">
                        <RegisterForm onSubmit={handleSubmit} isLoading={isLoading} error={error} />
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
