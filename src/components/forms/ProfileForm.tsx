'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Button } from '@/components/ui/Button';
import { Alert } from '@/components/ui/Alert';
import { User } from '@/types';
import { AlertCircle, User as UserIcon, Mail, Phone, FileText, Calendar } from 'lucide-react';

const profileSchema = z.object({
    first_name: z.string().min(1, 'El nombre es requerido'),
    last_name: z.string().min(1, 'El apellido es requerido'),
    phone: z.string().optional(),
    gender: z.enum(['M', 'F', 'O', 'N']).nullable().optional().or(z.literal('')),
    birth_date: z.string().optional().nullable(),
    address: z.string().optional().nullable(),
    professional_title: z.string().optional().nullable(),
    specialization: z.string().optional().nullable(),
    biography: z.string().optional().nullable(),
    receive_notifications: z.boolean().default(true),
    receive_promotions: z.boolean().default(false),
    language_preference: z.string().default('es'),
});

type ProfileFormData = z.infer<typeof profileSchema>;

interface ProfileFormProps {
    user: User;
    onSubmit: (data: ProfileFormData) => Promise<void>;
    isLoading?: boolean;
    error?: string | null;
    success?: string | null;
}

const genderOptions = [
    { value: '', label: 'Seleccione' },
    { value: 'M', label: 'Masculino' },
    { value: 'F', label: 'Femenino' },
    { value: 'O', label: 'Otro' },
    { value: 'N', label: 'Prefiero no decirlo' },
];

const languageOptions = [
    { value: 'es', label: 'Español' },
    { value: 'en', label: 'English' },
];

export const ProfileForm: React.FC<ProfileFormProps> = ({
    user,
    onSubmit,
    isLoading = false,
    error,
    success,
}) => {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<ProfileFormData>({
        resolver: zodResolver(profileSchema) as any,
        defaultValues: {
            first_name: user.first_name,
            last_name: user.last_name,
            phone: user.phone || '',
            gender: (user.gender as any) || '',
            birth_date: user.birth_date ? user.birth_date.split('T')[0] : '',
            address: user.address || '',
            professional_title: user.professional_title || '',
            specialization: user.specialization || '',
            biography: user.biography || '',
            receive_notifications: user.receive_notifications,
            receive_promotions: user.receive_promotions,
            language_preference: user.language_preference || 'es',
        },
    });

    return (
        <form onSubmit={handleSubmit((data) => onSubmit(data))} className="space-y-6">
            {error && (
                <Alert variant="error">
                    <AlertCircle className="w-4 h-4" />
                    <span>{error}</span>
                </Alert>
            )}

            {success && (
                <Alert variant="success">
                    <span>{success}</span>
                </Alert>
            )}

            {/* Información personal */}
            <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Información Personal</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                        label="Nombres"
                        icon={<UserIcon className="w-4 h-4" />}
                        error={errors.first_name?.message}
                        {...register('first_name')}
                    />
                    <Input
                        label="Apellidos"
                        icon={<UserIcon className="w-4 h-4" />}
                        error={errors.last_name?.message}
                        {...register('last_name')}
                    />
                    <Input
                        label="Correo electrónico"
                        value={user.email}
                        disabled
                        icon={<Mail className="w-4 h-4" />}
                    />
                    <Input
                        label="DNI"
                        value={user.document_number}
                        disabled
                        icon={<FileText className="w-4 h-4" />}
                    />
                    <Input
                        label="Celular"
                        placeholder="987654321"
                        icon={<Phone className="w-4 h-4" />}
                        error={errors.phone?.message}
                        {...register('phone')}
                    />
                    <Select
                        label="Género"
                        options={genderOptions}
                        error={errors.gender?.message}
                        {...register('gender')}
                    />
                    <Input
                        label="Fecha de nacimiento"
                        type="date"
                        icon={<Calendar className="w-4 h-4" />}
                        error={errors.birth_date?.message}
                        {...register('birth_date')}
                    />
                    <div className="md:col-span-2">
                        <Input
                            label="Dirección"
                            placeholder="Tu dirección"
                            error={errors.address?.message}
                            {...register('address')}
                        />
                    </div>
                </div>
            </div>

            {/* Información profesional (para instructores) */}
            {user.user_type === 'INSTRUCTOR' && (
                <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Información Profesional</h3>
                    <div className="space-y-4">
                        <Input
                            label="Título profesional"
                            placeholder="Ing. Civil, Contador Público, etc."
                            error={errors.professional_title?.message}
                            {...register('professional_title')}
                        />
                        <Input
                            label="Especialización"
                            placeholder="Gestión de proyectos, Finanzas, etc."
                            error={errors.specialization?.message}
                            {...register('specialization')}
                        />
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Biografía</label>
                            <textarea
                                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                                rows={4}
                                placeholder="Cuéntanos sobre tu experiencia profesional..."
                                {...register('biography')}
                            />
                            {errors.biography && (
                                <p className="mt-1 text-sm text-red-500">{errors.biography.message}</p>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Preferencias */}
            <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Preferencias</h3>
                <div className="space-y-3">
                    <Select
                        label="Idioma preferido"
                        options={languageOptions}
                        error={errors.language_preference?.message}
                        {...register('language_preference')}
                    />
                    <label className="flex items-center gap-2">
                        <input
                            type="checkbox"
                            className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
                            {...register('receive_notifications')}
                        />
                        <span className="text-sm text-gray-700">Recibir notificaciones del sistema</span>
                    </label>
                    <label className="flex items-center gap-2">
                        <input
                            type="checkbox"
                            className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
                            {...register('receive_promotions')}
                        />
                        <span className="text-sm text-gray-700">Recibir ofertas y promociones</span>
                    </label>
                </div>
            </div>

            <div className="flex justify-end">
                <Button type="submit" variant="primary" isLoading={isLoading}>
                    Guardar Cambios
                </Button>
            </div>
        </form>
    );
};

ProfileForm.displayName = 'ProfileForm';
