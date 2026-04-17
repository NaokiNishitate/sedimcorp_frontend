'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Button } from '@/components/ui/Button';
import { Alert } from '@/components/ui/Alert';
import { Mail, Lock, User, FileText, Phone, AlertCircle, Eye, EyeOff } from 'lucide-react';
import Link from 'next/link';

const registerSchema = z.object({
    email: z.string().email('Ingrese un correo electrónico válido'),
    password: z.string()
        .min(8, 'La contraseña debe tener al menos 8 caracteres')
        .regex(/[A-Z]/, 'Debe contener al menos una mayúscula')
        .regex(/[a-z]/, 'Debe contener al menos una minúscula')
        .regex(/[0-9]/, 'Debe contener al menos un número'),
    password_confirm: z.string().min(1, 'Confirme su contraseña'),
    first_name: z.string().min(1, 'El nombre es requerido'),
    last_name: z.string().min(1, 'El apellido es requerido'),
    document_type: z.enum(['DNI', 'CE', 'PASSPORT']),
    document_number: z.string().min(1, 'El número de documento es requerido'),
    phone: z.string().optional(),
}).refine((data) => data.password === data.password_confirm, {
    message: 'Las contraseñas no coinciden',
    path: ['password_confirm'],
}).refine((data) => {
    if (data.document_type === 'DNI') return data.document_number.length === 8 && /^\d+$/.test(data.document_number);
    if (data.document_type === 'CE') return data.document_number.length >= 8 && data.document_number.length <= 12;
    return data.document_number.length >= 5;
}, {
    message: 'Número de documento no válido para el tipo seleccionado',
    path: ['document_number'],
});

type RegisterFormData = z.infer<typeof registerSchema>;

interface RegisterFormProps {
    onSubmit: (data: RegisterFormData) => Promise<void>;
    isLoading?: boolean;
    error?: string | null;
}

const documentTypeOptions = [
    { value: 'DNI', label: 'DNI' },
    { value: 'CE', label: 'Carnet de Extranjería' },
    { value: 'PASSPORT', label: 'Pasaporte' },
];

export const RegisterForm: React.FC<RegisterFormProps> = ({
    onSubmit,
    isLoading = false,
    error,
}) => {
    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
    } = useForm<RegisterFormData>({
        resolver: zodResolver(registerSchema),
        defaultValues: {
            document_type: 'DNI',
        },
    });

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const password = watch('password');

    const handleFormSubmit = async (data: RegisterFormData) => {
        try {
            await onSubmit(data);
        } catch (err) {
            // Error ya manejado en el contexto
        }
    };

    const togglePasswordVisibility = (e: React.MouseEvent) => {
        e.preventDefault();
        setShowPassword(!showPassword);
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {error && (
                <Alert variant="error">
                    <AlertCircle className="w-4 h-4" />
                    <span>{error}</span>
                </Alert>
            )}

            <div className="grid grid-cols-2 gap-4">
                <Input
                    label="Nombres"
                    placeholder="Juan"
                    icon={<User className="w-4 h-4" />}
                    error={errors.first_name?.message}
                    {...register('first_name')}
                />
                <Input
                    label="Apellidos"
                    placeholder="Pérez"
                    icon={<User className="w-4 h-4" />}
                    error={errors.last_name?.message}
                    {...register('last_name')}
                />
            </div>

            <Input
                label="Correo electrónico"
                type="email"
                placeholder="correo@ejemplo.com"
                icon={<Mail className="w-4 h-4" />}
                error={errors.email?.message}
                {...register('email')}
            />

            <div className="grid grid-cols-3 gap-4">
                <Select
                    label="Tipo doc."
                    options={documentTypeOptions}
                    error={errors.document_type?.message}
                    {...register('document_type')}
                />
                <div className="col-span-2">
                    <Input
                        label="Número de documento"
                        placeholder="12345678"
                        icon={<FileText className="w-4 h-4" />}
                        error={errors.document_number?.message}
                        {...register('document_number')}
                    />
                </div>
            </div>

            <Input
                label="Celular (opcional)"
                type="tel"
                placeholder="987654321"
                icon={<Phone className="w-4 h-4" />}
                error={errors.phone?.message}
                {...register('phone')}
            />

            <Input
                label="Contraseña"
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                icon={<Lock className="w-4 h-4" />}
                rightIcon={
                    <button
                        type="button"
                        onClick={togglePasswordVisibility}
                        className="focus:outline-none text-gray-400 hover:text-gray-600"
                    >
                        {showPassword ? 'Ocultar' : 'Mostrar'}
                    </button>
                }
                error={errors.password?.message}
                {...register('password')}
            />

            <Input
                label="Confirmar contraseña"
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                icon={<Lock className="w-4 h-4" />}
                error={errors.password_confirm?.message}
                {...register('password_confirm')}
            />

            {password && password.length > 0 && (
                <div className="text-xs text-gray-500 space-y-1">
                    <p className={password.length >= 8 ? 'text-green-600' : ''}>
                        • Mínimo 8 caracteres
                    </p>
                    <p className={/[A-Z]/.test(password) ? 'text-green-600' : ''}>
                        • Al menos una mayúscula
                    </p>
                    <p className={/[a-z]/.test(password) ? 'text-green-600' : ''}>
                        • Al menos una minúscula
                    </p>
                    <p className={/[0-9]/.test(password) ? 'text-green-600' : ''}>
                        • Al menos un número
                    </p>
                </div>
            )}

            <Button
                type="submit"
                variant="primary"
                fullWidth
                isLoading={isLoading}
            >
                Registrarse
            </Button>

            <div className="text-center">
                <p className="text-sm text-gray-600">
                    ¿Ya tienes una cuenta?{' '}
                    <Link href="/login" className="text-primary-600 hover:text-primary-700 font-medium">
                        Inicia sesión aquí
                    </Link>
                </p>
            </div>
        </form>
    );
};

RegisterForm.displayName = 'RegisterForm';
