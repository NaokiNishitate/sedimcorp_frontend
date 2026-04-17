'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { Alert } from '@/components/ui/Alert';
import { Lock, Eye, EyeOff, CheckCircle, ArrowLeft } from 'lucide-react';

function ResetPasswordForm() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const { resetPasswordConfirm, isLoading } = useAuth();
    const [showPassword, setShowPassword] = useState(false);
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

    if (submitted) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-primary py-12 px-4">
                <div className="max-w-md w-full">
                    <Card className="shadow-2xl">
                        <CardContent className="p-8 text-center">
                            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <CheckCircle className="w-10 h-10 text-green-600" />
                            </div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-2">¡Contraseña restablecida!</h2>
                            <p className="text-gray-600 mb-6">
                                Tu contraseña ha sido actualizada correctamente. Ahora puedes iniciar sesión con tu nueva contraseña.
                            </p>
                            <Link href="/login">
                                <Button variant="primary" leftIcon={<ArrowLeft className="w-4 h-4" />}>
                                    Iniciar sesión
                                </Button>
                            </Link>
                        </CardContent>
                    </Card>
                </div>
            </div>
        );
    }

    if (!token) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-primary">
                <div className="text-white text-center">
                    <div className="w-16 h-16 border-4 border-white border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p>Verificando token...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-primary py-12 px-4">
            <div className="max-w-md w-full">
                <div className="text-center mb-8">
                    <div className="flex justify-center mb-4">
                        <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                            <Lock className="w-8 h-8 text-white" />
                        </div>
                    </div>
                    <h1 className="text-3xl font-bold text-white">Nueva contraseña</h1>
                    <p className="text-white/80 mt-2">Ingresa tu nueva contraseña</p>
                </div>

                <Card className="shadow-2xl">
                    <CardContent className="p-8">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {apiError && (
                                <Alert variant="error">
                                    <span>{apiError}</span>
                                </Alert>
                            )}

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Nueva contraseña</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Lock className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        value={formData.password}
                                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                        className={`w-full pl-10 pr-10 py-2 border ${errors.password ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent`}
                                        placeholder="••••••••"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute inset-y-0 right-0 pr-3 flex items-center"
                                    >
                                        {showPassword ? <EyeOff className="h-5 w-5 text-gray-400" /> : <Eye className="h-5 w-5 text-gray-400" />}
                                    </button>
                                </div>
                                {errors.password && <p className="mt-1 text-sm text-red-500">{errors.password}</p>}
                            </div>

                            <Input
                                label="Confirmar contraseña"
                                type={showPassword ? 'text' : 'password'}
                                placeholder="••••••••"
                                value={formData.confirmPassword}
                                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                                error={errors.confirmPassword}
                                icon={<Lock className="w-4 h-4" />}
                            />

                            <div className="text-xs text-gray-500 space-y-1">
                                <p className={formData.password.length >= 8 ? 'text-green-600' : ''}>• Mínimo 8 caracteres</p>
                                <p className={/[A-Z]/.test(formData.password) ? 'text-green-600' : ''}>• Al menos una mayúscula</p>
                                <p className={/[a-z]/.test(formData.password) ? 'text-green-600' : ''}>• Al menos una minúscula</p>
                                <p className={/[0-9]/.test(formData.password) ? 'text-green-600' : ''}>• Al menos un número</p>
                            </div>

                            <Button type="submit" variant="primary" fullWidth isLoading={isLoading}>
                                Restablecer contraseña
                            </Button>

                            <div className="text-center">
                                <Link href="/login" className="text-sm text-primary-600 hover:text-primary-700 flex items-center justify-center gap-1">
                                    <ArrowLeft className="w-4 h-4" />
                                    Volver al inicio de sesión
                                </Link>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

export default function ResetPasswordPage() {
    return (
        <Suspense fallback={
            <div className="min-h-screen flex items-center justify-center bg-gradient-primary">
                <div className="text-white text-center">
                    <div className="w-16 h-16 border-4 border-white border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p>Cargando...</p>
                </div>
            </div>
        }>
            <ResetPasswordForm />
        </Suspense>
    );
}
