'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Alert } from '@/components/ui/Alert';
import { AlertCircle, User, Mail, FileText, Phone } from 'lucide-react';

const enrollmentSchema = z.object({
    first_name: z.string().min(1, 'El nombre es requerido'),
    last_name: z.string().min(1, 'El apellido es requerido'),
    email: z.string().email('Correo electrónico inválido'),
    document_number: z.string().min(8, 'DNI inválido').max(8, 'DNI inválido'),
    phone: z.string().optional(),
});

type EnrollmentFormData = z.infer<typeof enrollmentSchema>;

interface EnrollmentFormProps {
    courseTitle: string;
    onSubmit: (data: EnrollmentFormData) => Promise<void>;
    isLoading?: boolean;
    error?: string | null;
}

export const EnrollmentForm: React.FC<EnrollmentFormProps> = ({
    courseTitle,
    onSubmit,
    isLoading = false,
    error,
}) => {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<EnrollmentFormData>({
        resolver: zodResolver(enrollmentSchema),
    });

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {error && (
                <Alert variant="error">
                    <AlertCircle className="w-4 h-4" />
                    <span>{error}</span>
                </Alert>
            )}

            <div className="bg-blue-50 p-4 rounded-lg mb-4">
                <p className="text-sm text-blue-700">
                    Estás inscribiéndote al curso: <strong>{courseTitle}</strong>
                </p>
            </div>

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

            <Input
                label="DNI"
                placeholder="12345678"
                icon={<FileText className="w-4 h-4" />}
                error={errors.document_number?.message}
                {...register('document_number')}
            />

            <Input
                label="Celular (opcional)"
                placeholder="987654321"
                icon={<Phone className="w-4 h-4" />}
                error={errors.phone?.message}
                {...register('phone')}
            />

            <Button type="submit" variant="primary" fullWidth isLoading={isLoading}>
                Confirmar Inscripción
            </Button>

            <p className="text-xs text-gray-500 text-center">
                Al inscribirte, aceptas nuestros términos y condiciones.
                Los datos proporcionados serán utilizados para la emisión de tu certificado.
            </p>
        </form>
    );
};

EnrollmentForm.displayName = 'EnrollmentForm';
