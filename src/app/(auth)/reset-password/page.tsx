'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { useAuth } from '@/hooks/useAuth';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { Alert } from '@/components/ui/Alert';
import { Lock, CheckCircle, ArrowLeft } from 'lucide-react';
import { ThemeToggle } from '@/components/ui/ThemeToggle';

function ResetPasswordForm() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const { resetPasswordConfirm, isLoading } = useAuth();
    const [token, setToken] = useState<string | null>(null);
    const [formData, setFormData] = useState({
        password: '',
        confirmPassword: '',
    });
    const [errors, setErrors] = useState<{ password?: string; confirmPassword?: string }>({});
    const [submitted, setSubmitted] = useState(false);
    const [apiError, setApiError] = useState<string | null>(null);

    useEffect(() => {
        const tokenParam = searchParams.get('token');
        if (!tokenParam) {
            router.push('/login');
        } else {
            setToken(tokenParam);
        }
    }, [searchParams, router]);

    const validateForm = () => {
        const newErrors: { password?: string; confirmPassword?: string } = {};

        if (!formData.password) {
            newErrors.password = 'La contraseña es requerida';
        } else if (formData.password.length < 8) {
            newErrors.password = 'La contraseña debe tener al menos 8 caracteres';
        } else if (!/[A-Z]/.test(formData.password)) {
            newErrors.password = 'Debe contener al menos una mayúscula';
        } else if (!/[a-z]/.test(formData.password)) {
            newErrors.password = 'Debe contener al menos una minúscula';
        } else if (!/[0-9]/.test(formData.password)) {
            newErrors.password = 'Debe contener al menos un número';
        }

        if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Las contraseñas no coinciden';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!validateForm() || !token) return;

        setApiError(null);
        try {
            await resetPasswordConfirm(token, formData.password);
            setSubmitted(true);
        } catch (err: any) {
            setApiError(err.response?.data?.error || 'Error al restablecer la contraseña. El enlace puede haber expirado.');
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
                        <div className="relative w-28 h-28 p-6 bg-white dark:bg-navy-900 rounded-[32px] shadow-2xl border border-gray-50 dark:border-gray-800 transform -rotate-3 hover:rotate-0 transition-all duration-500">
                            <Image 
                                src="/images/logo.png" 
                                alt="SEDIMCORP" 
                                fill
                                className="object-contain p-4"
                            />
                        </div>
                    </div>
                    <h1 className="text-5xl font-black text-navy-700 dark:text-white tracking-tighter uppercase">Nueva clave</h1>
                    <p className="text-gray-500 dark:text-gray-400 mt-4 text-xl font-medium uppercase tracking-widest text-xs">Crea una contraseña segura</p>
                </div>

                {/* Formulario */}
                <Card className="rounded-[48px] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.1)] dark:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.5)] border border-gray-50 dark:border-gray-800 overflow-hidden bg-white dark:bg-navy-900/80 backdrop-blur-xl transition-all duration-500">
                    <div className="h-3 bg-gradient-to-r from-primary-600 via-primary-500 to-accent-500 dark:from-primary-500 dark:via-primary-700 dark:to-navy-800 transition-colors duration-500"></div>
                    <CardContent className="p-12 sm:p-16">
                        {!token ? (
                            <div className="text-center py-12">
                                <div className="w-16 h-16 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                                <p className="text-gray-600 dark:text-gray-400 font-medium">Verificando seguridad...</p>
                            </div>
                        ) : submitted ? (
                            <div className="text-center">
                                <div className="w-24 h-24 bg-green-50 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-8">
                                    <CheckCircle className="w-10 h-10 text-green-600 dark:text-green-400" />
                                </div>
                                <h2 className="text-3xl font-black text-navy-700 dark:text-white mb-4 uppercase tracking-tight">¡Éxito!</h2>
                                <p className="text-gray-600 dark:text-gray-400 mb-10 leading-relaxed font-medium">
                                    Tu contraseña ha sido actualizada correctamente. <br />
                                    Ya puedes acceder a tu panel.
                                </p>
                                <Link href="/login">
                                    <Button variant="primary" fullWidth leftIcon={<ArrowLeft className="w-4 h-4" />}>
                                        Iniciar sesión
                                    </Button>
                                </Link>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                {apiError && (
                                    <Alert variant="error">
                                        <span>{apiError}</span>
                                    </Alert>
                                )}

                                <Input
                                    label="Nueva contraseña"
                                    type="password"
                                    placeholder="••••••••"
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                    error={errors.password}
                                    icon={<Lock className="w-4 h-4" />}
                                />

                                <Input
                                    label="Confirmar contraseña"
                                    type="password"
                                    placeholder="••••••••"
                                    value={formData.confirmPassword}
                                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                                    error={errors.confirmPassword}
                                    icon={<Lock className="w-4 h-4" />}
                                />

                                <div className="p-6 bg-gray-50 dark:bg-navy-900/50 rounded-[24px] space-y-4 border border-gray-100 dark:border-gray-800">
                                    <p className="text-xs font-black text-navy-700 dark:text-gray-300 uppercase tracking-widest">Requisitos de seguridad</p>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className={`text-[10px] font-bold uppercase tracking-wider flex items-center gap-2 ${formData.password.length >= 8 ? 'text-green-600 dark:text-green-400' : 'text-gray-400 dark:text-gray-600'}`}>
                                            <div className={`w-1.5 h-1.5 rounded-full ${formData.password.length >= 8 ? 'bg-green-600 dark:bg-green-400 shadow-[0_0_8px_rgba(34,197,94,0.5)]' : 'bg-gray-300 dark:bg-gray-700'}`}></div>
                                            8+ Caracteres
                                        </div>
                                        <div className={`text-[10px] font-bold uppercase tracking-wider flex items-center gap-2 ${/[A-Z]/.test(formData.password) ? 'text-green-600 dark:text-green-400' : 'text-gray-400 dark:text-gray-600'}`}>
                                            <div className={`w-1.5 h-1.5 rounded-full ${/[A-Z]/.test(formData.password) ? 'bg-green-600 dark:bg-green-400 shadow-[0_0_8px_rgba(34,197,94,0.5)]' : 'bg-gray-300 dark:bg-gray-700'}`}></div>
                                            Mayúscula
                                        </div>
                                        <div className={`text-[10px] font-bold uppercase tracking-wider flex items-center gap-2 ${/[a-z]/.test(formData.password) ? 'text-green-600 dark:text-green-400' : 'text-gray-400 dark:text-gray-600'}`}>
                                            <div className={`w-1.5 h-1.5 rounded-full ${/[a-z]/.test(formData.password) ? 'bg-green-600 dark:bg-green-400 shadow-[0_0_8px_rgba(34,197,94,0.5)]' : 'bg-gray-300 dark:bg-gray-700'}`}></div>
                                            Minúscula
                                        </div>
                                        <div className={`text-[10px] font-bold uppercase tracking-wider flex items-center gap-2 ${/[0-9]/.test(formData.password) ? 'text-green-600 dark:text-green-400' : 'text-gray-400 dark:text-gray-600'}`}>
                                            <div className={`w-1.5 h-1.5 rounded-full ${/[0-9]/.test(formData.password) ? 'bg-green-600 dark:bg-green-400 shadow-[0_0_8px_rgba(34,197,94,0.5)]' : 'bg-gray-300 dark:bg-gray-700'}`}></div>
                                            Número
                                        </div>
                                    </div>
                                </div>

                                <Button type="submit" variant="primary" fullWidth isLoading={isLoading}>
                                    Restablecer contraseña
                                </Button>
                            </form>
                        )}
                    </CardContent>
                </Card>

                {/* Footer text */}
                <p className="mt-12 text-center text-gray-400 dark:text-gray-600 text-xs font-black uppercase tracking-[0.3em]">
                    &copy; {new Date().getFullYear()} SEDIMCORP &bull; Seguridad Elite
                </p>
            </div>
        </div>
    );
}

export default function ResetPasswordPage() {
    return (
        <Suspense fallback={
            <div className="min-h-screen flex items-center justify-center bg-white dark:bg-navy-950 relative overflow-hidden transition-colors duration-500">
                <div className="text-center relative z-10">
                    <div className="w-16 h-16 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4 shadow-xl"></div>
                    <p className="font-black text-xs uppercase tracking-widest text-navy-700 dark:text-white">Cargando seguridad...</p>
                </div>
            </div>
        }>
            <ResetPasswordForm />
        </Suspense>
    );
}
