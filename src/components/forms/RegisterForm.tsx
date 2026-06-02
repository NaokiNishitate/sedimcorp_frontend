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
    user_type: z.enum(['ADMIN', 'STAFF', 'INSTRUCTOR', 'PARTICIPANT']),
    professional_title: z.string().optional(),
    phone: z.string()
        .regex(/^9\d{8}$/, 'El celular debe tener 9 dígitos y comenzar con 9')
        .optional()
        .or(z.literal('')),
}).refine((data) => data.password === data.password_confirm, {
    message: 'Las contraseñas no coinciden',
    path: ['password_confirm'],
}).refine((data) => {
    if (data.document_type === 'DNI') return data.document_number.length === 8 && /^\d+$/.test(data.document_number);
    if (data.document_type === 'CE') return /^\d{8,12}$/.test(data.document_number);
    if (data.document_type === 'PASSPORT') return /^[a-zA-Z0-9]{9,12}$/.test(data.document_number);
    return true;
}, {
    message: 'Número de documento no válido para el tipo seleccionado',
    path: ['document_number'],
}).refine((data) => {
    if (data.user_type === 'INSTRUCTOR' && !data.professional_title) return false;
    return true;
}, {
    message: 'El título profesional es requerido para instructores',
    path: ['professional_title'],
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

const userTypeOptions = [
    { value: 'PARTICIPANT', label: 'Participante' },
    { value: 'INSTRUCTOR', label: 'Instructor' },
    { value: 'STAFF', label: 'Coordinador' },
    { value: 'ADMIN', label: 'Administrador' },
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
            user_type: 'PARTICIPANT',
        },
    });

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const password = watch('password');
    const userType = watch('user_type');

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

            <div className="grid grid-cols-2 gap-4">
                <Select
                    label="Tipo de Usuario"
                    options={userTypeOptions}
                    error={errors.user_type?.message}
                    {...register('user_type')}
                />
                <Input
                    label="Celular (opcional)"
                    type="tel"
                    placeholder="987654321"
                    icon={<Phone className="w-4 h-4" />}
                    error={errors.phone?.message}
                    {...register('phone')}
                />
            </div>

            {userType === 'INSTRUCTOR' && (
                <Input
                    label="Título Profesional"
                    placeholder="Ingeniero de Sistemas"
                    icon={<FileText className="w-4 h-4" />}
                    error={errors.professional_title?.message}
                    {...register('professional_title')}
                />
            )}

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
                type={showConfirmPassword ? 'text' : 'password'}
                placeholder="••••••••"
                icon={<Lock className="w-4 h-4" />}
                rightIcon={
                    <button
                        type="button"
                        onClick={(e) => {
                            e.preventDefault();
                            setShowConfirmPassword(!showConfirmPassword);
                        }}
                        className="focus:outline-none text-gray-400 hover:text-gray-600"
                    >
                        {showConfirmPassword ? 'Ocultar' : 'Mostrar'}
                    </button>
                }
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
                <p className="text-sm text-gray-600 dark:text-gray-400">
                    ¿Ya tienes una cuenta?{' '}
                    <Link href="/login" className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium transition-colors">
                        Inicia sesión aquí
                    </Link>
                </p>
            </div>
        </form>
    );
};

RegisterForm.displayName = 'RegisterForm';
