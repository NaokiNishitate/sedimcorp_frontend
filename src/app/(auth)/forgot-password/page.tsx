'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useAuth } from '@/hooks/useAuth';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { Alert } from '@/components/ui/Alert';
import { Mail, ArrowLeft, Send } from 'lucide-react';
import { ThemeToggle } from '@/components/ui/ThemeToggle';

export default function ForgotPasswordPage() {
    const { resetPassword, isLoading } = useAuth();
    const [email, setEmail] = useState('');
    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email) {
            setError('Ingrese su correo electrónico');
            return;
        }
        if (!/\S+@\S+\.\S+/.test(email)) {
            setError('Ingrese un correo válido');
            return;
        }

        setError('');
        try {
            await resetPassword(email);
            setSubmitted(true);
        } catch (err) {
            setSubmitted(true);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-white dark:bg-navy-950 py-20 px-6 sm:px-10 lg:px-12 relative overflow-hidden transition-colors duration-500">
            {/* Background Effects */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary-600/10 dark:bg-primary-500/5 rounded-full blur-[140px] animate-pulse-slow"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-accent-500/5 dark:bg-navy-800/20 rounded-full blur-[140px] animate-pulse-slow"></div>
                <div className="absolute inset-0 bg-[url('/images/grid-pattern.svg')] opacity-[0.03] dark:opacity-[0.05]"></div>
            </div>

            {/* Top Bar */}
            <div className="absolute top-10 left-6 right-6 flex justify-between items-center z-20">
                <Link 
                    href="/login" 
                    className="flex items-center gap-3 px-6 py-3 bg-gray-50 dark:bg-navy-900 hover:bg-white dark:hover:bg-navy-800 text-navy-700 dark:text-primary-400 rounded-2xl transition-all border border-gray-100 dark:border-gray-800 shadow-xl group"
                >
                    <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
                    <span className="font-black text-xs uppercase tracking-[0.2em]">Volver</span>
                </Link>
                <ThemeToggle className="scale-110 shadow-2xl" />
            </div>

            <div className="max-w-xl w-full relative z-10 animate-fade-in">
                {/* Logo */}
                <div className="text-center mb-14">
                    <div className="flex justify-center mb-10">
                        <div className="relative w-28 h-28 p-6 bg-white dark:bg-navy-900 rounded-[32px] shadow-2xl border border-gray-50 dark:border-gray-800 transform rotate-3 hover:rotate-0 transition-all duration-500">
                            <Image 
                                src="/images/logo.png" 
                                alt="SEDIMCORP" 
                                fill
                                className="object-contain p-4"
                            />
                        </div>
                    </div>
                    <h1 className="text-5xl font-black text-navy-700 dark:text-white tracking-tighter uppercase">Restablecer</h1>
                    <p className="text-gray-500 dark:text-gray-400 mt-4 text-xl font-medium uppercase tracking-widest text-xs">Recupera el acceso a tu cuenta</p>
                </div>

                {/* Formulario */}
                <Card className="rounded-[48px] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.1)] dark:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.5)] border border-gray-50 dark:border-gray-800 overflow-hidden bg-white dark:bg-navy-900/80 backdrop-blur-xl transition-all duration-500">
                    <div className="h-3 bg-gradient-to-r from-primary-600 via-primary-500 to-accent-500 dark:from-primary-500 dark:via-primary-700 dark:to-navy-800 transition-colors duration-500"></div>
                    <CardContent className="p-12 sm:p-16">
                        {submitted ? (
                            <div className="text-center">
                                <div className="w-24 h-24 bg-green-50 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-8">
                                    <Send className="w-10 h-10 text-green-600 dark:text-green-400" />
                                </div>
                                <h2 className="text-3xl font-black text-navy-700 dark:text-white mb-4 uppercase tracking-tight">¡Correo enviado!</h2>
                                <p className="text-gray-600 dark:text-gray-400 mb-10 leading-relaxed font-medium">
                                    Hemos enviado un enlace para restablecer tu contraseña a <br />
                                    <strong className="text-navy-700 dark:text-primary-400">{email}</strong>. 
                                </p>
                                <Link href="/login">
                                    <Button variant="primary" fullWidth leftIcon={<ArrowLeft className="w-4 h-4" />}>
                                        Volver al inicio de sesión
                                    </Button>
                                </Link>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-8">
                                {error && (
                                    <Alert variant="error">
                                        <span>{error}</span>
                                    </Alert>
                                )}

                                <Input
                                    label="Correo electrónico"
                                    type="email"
                                    placeholder="correo@ejemplo.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    icon={<Mail className="w-4 h-4" />}
                                />

                                <Button type="submit" variant="primary" fullWidth isLoading={isLoading} leftIcon={<Send className="w-4 h-4" />}>
                                    Enviar enlace
                                </Button>

                                <div className="text-center">
                                    <Link href="/login" className="text-xs text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-black uppercase tracking-widest inline-flex items-center gap-2 transition-colors">
                                        <ArrowLeft className="w-4 h-4" />
                                        Inicio de sesión
                                    </Link>
                                </div>
                            </form>
                        )}
                    </CardContent>
                </Card>

                {/* Footer text */}
                <p className="mt-12 text-center text-gray-400 dark:text-gray-600 text-xs font-black uppercase tracking-[0.3em]">
                    &copy; {new Date().getFullYear()} SEDIMCORP &bull; Seguridad Pro
                </p>
            </div>
        </div>
    );
}
