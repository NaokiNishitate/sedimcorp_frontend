'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Alert } from '@/components/ui/Alert';
import { Mail, Lock, AlertCircle } from 'lucide-react';
import Link from 'next/link';

const loginSchema = z.object({
    email: z.string().email('Ingrese un correo electrónico válido'),
    password: z.string().min(1, 'La contraseña es requerida'),
});

type LoginFormData = z.infer<typeof loginSchema>;

interface LoginFormProps {
    onSubmit: (data: LoginFormData) => Promise<void>;
    isLoading?: boolean;
    error?: string | null;
}

export const LoginForm: React.FC<LoginFormProps> = ({
    onSubmit,
    isLoading = false,
    error,
}) => {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginFormData>({
        resolver: zodResolver(loginSchema),
    });

    const [showPassword, setShowPassword] = useState(false);

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {error && (
                <Alert variant="error">
                    <AlertCircle className="w-4 h-4" />
                    <span>{error}</span>
                </Alert>
            )}

            <Input
                label="Correo electrónico"
                type="email"
                placeholder="correo@ejemplo.com"
                icon={<Mail className="w-4 h-4" />}
                error={errors.email?.message}
                {...register('email')}
            />

            <div>
                <Input
                    label="Contraseña"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    icon={<Lock className="w-4 h-4" />}
                    error={errors.password?.message}
                    {...register('password')}
                />
                <div className="flex justify-end mt-1">
                    <Link
                        href="/forgot-password"
                        className="text-xs text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors"
                    >
                        ¿Olvidaste tu contraseña?
                    </Link>
                </div>
            </div>

            <Button
                type="submit"
                variant="primary"
                fullWidth
                isLoading={isLoading}
            >
                Iniciar Sesión
            </Button>

            <div className="text-center">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                    ¿No tienes una cuenta?{' '}
                    <Link href="/register" className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium transition-colors">
                        Regístrate aquí
                    </Link>
                </p>
            </div>
        </form>
    );
};

LoginForm.displayName = 'LoginForm';
