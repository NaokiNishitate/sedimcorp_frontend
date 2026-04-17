'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { Alert } from '@/components/ui/Alert';
import { Mail, ArrowLeft, Send, CheckCircle } from 'lucide-react';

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
            // El contexto ya maneja el error, pero no lo muestra por seguridad
            setSubmitted(true);
        }
    };

    if (submitted) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-primary py-12 px-4">
                <div className="max-w-md w-full">
                    <Card className="shadow-2xl">
                        <CardContent className="p-8 text-center">
                            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Send className="w-10 h-10 text-green-600" />
                            </div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-2">Revisa tu correo</h2>
                            <p className="text-gray-600 mb-6">
                                Te hemos enviado un enlace para restablecer tu contraseña a <strong>{email}</strong>.
                                Si no lo recibes en unos minutos, revisa tu carpeta de spam.
                            </p>
                            <Link href="/login">
                                <Button variant="outline" leftIcon={<ArrowLeft className="w-4 h-4" />}>
                                    Volver al inicio de sesión
                                </Button>
                            </Link>
                        </CardContent>
                    </Card>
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
                            <Mail className="w-8 h-8 text-white" />
                        </div>
                    </div>
                    <h1 className="text-3xl font-bold text-white">¿Olvidaste tu contraseña?</h1>
                    <p className="text-white/80 mt-2">Ingresa tu correo y te enviaremos un enlace para restablecerla</p>
                </div>

                <Card className="shadow-2xl">
                    <CardContent className="p-8">
                        <form onSubmit={handleSubmit} className="space-y-6">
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
