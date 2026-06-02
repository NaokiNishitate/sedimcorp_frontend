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
    phone: z.string()
        .regex(/^9\d{8}$/, 'El celular debe tener 9 dígitos y comenzar con 9')
        .optional()
        .or(z.literal('')),
    gender: z.enum(['M', 'F', 'O', 'N']).nullable().optional().or(z.literal('')),
    birth_date: z.string().optional().nullable().or(z.literal('')),
    address: z.string().optional().nullable().or(z.literal('')),
    professional_title: z.string().optional().nullable().or(z.literal('')),
    specialization: z.string().optional().nullable().or(z.literal('')),
    biography: z.string().optional().nullable().or(z.literal('')),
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
        <form onSubmit={handleSubmit((data) => onSubmit(data))} className="space-y-8">
            {error && (
                <Alert variant="error" className="rounded-2xl border-none animate-shake">
                    <AlertCircle className="w-5 h-5" />
                    <span className="font-bold">{error}</span>
                </Alert>
            )}

            {success && (
                <Alert variant="success" className="rounded-2xl border-none animate-fade-in">
                    <span className="font-bold">{success}</span>
                </Alert>
            )}

            {/* Información personal */}
            <div className="bg-gray-50 dark:bg-navy-800/50 p-8 rounded-[32px] border border-gray-100 dark:border-navy-700/50 transition-colors">
                <h3 className="text-xl font-black text-navy-700 dark:text-white mb-6 uppercase tracking-tighter">Información Personal</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Input
                        label="Nombres"
                        icon={<UserIcon className="w-4 h-4" />}
                        error={errors.first_name?.message}
                        {...register('first_name')}
                        className="dark:bg-navy-900 border-none rounded-xl"
                    />
                    <Input
                        label="Apellidos"
                        icon={<UserIcon className="w-4 h-4" />}
                        error={errors.last_name?.message}
                        {...register('last_name')}
                        className="dark:bg-navy-900 border-none rounded-xl"
                    />
                    <Input
                        label="Correo electrónico"
                        value={user.email}
                        disabled
                        icon={<Mail className="w-4 h-4" />}
                        className="dark:bg-navy-900/50 border-none rounded-xl opacity-70"
                    />
                    <Input
                        label="DNI"
                        value={user.document_number}
                        disabled
                        icon={<FileText className="w-4 h-4" />}
                        className="dark:bg-navy-900/50 border-none rounded-xl opacity-70"
                    />
                    <Input
                        label="Celular"
                        placeholder="987654321"
                        icon={<Phone className="w-4 h-4" />}
                        error={errors.phone?.message}
                        {...register('phone')}
                        className="dark:bg-navy-900 border-none rounded-xl"
                    />
                    <Select
                        label="Género"
                        options={genderOptions}
                        error={errors.gender?.message}
                        {...register('gender')}
                        className="dark:bg-navy-900 border-none rounded-xl"
                    />
                    <Input
                        label="Fecha de nacimiento"
                        type="date"
                        icon={<Calendar className="w-4 h-4" />}
                        error={errors.birth_date?.message}
                        {...register('birth_date')}
                        className="dark:bg-navy-900 border-none rounded-xl"
                    />
                    <div className="md:col-span-2">
                        <Input
                            label="Dirección"
                            placeholder="Tu dirección"
                            error={errors.address?.message}
                            {...register('address')}
                            className="dark:bg-navy-900 border-none rounded-xl"
                        />
                    </div>
                </div>
            </div>

            {/* Información profesional (para instructores) */}
            {user.user_type === 'INSTRUCTOR' && (
                <div className="bg-gray-50 dark:bg-navy-800/50 p-8 rounded-[32px] border border-gray-100 dark:border-navy-700/50 transition-colors">
                    <h3 className="text-xl font-black text-navy-700 dark:text-white mb-6 uppercase tracking-tighter">Información Profesional</h3>
                    <div className="space-y-6">
                        <Input
                            label="Título profesional"
                            placeholder="Ing. Civil, Contador Público, etc."
                            error={errors.professional_title?.message}
                            {...register('professional_title')}
                            className="dark:bg-navy-900 border-none rounded-xl"
                        />
                        <Input
                            label="Especialización"
                            placeholder="Gestión de proyectos, Finanzas, etc."
                            error={errors.specialization?.message}
                            {...register('specialization')}
                            className="dark:bg-navy-900 border-none rounded-xl"
                        />
                        <div>
                            <label className="block text-[10px] font-black text-gray-400 dark:text-navy-500 uppercase tracking-widest mb-2 ml-1">Biografía</label>
                            <textarea
                                className="w-full p-4 bg-white dark:bg-navy-900 border border-gray-200 dark:border-none rounded-2xl focus:ring-2 focus:ring-primary-500 focus:border-transparent text-navy-700 dark:text-gray-300 font-medium transition-all"
                                rows={4}
                                placeholder="Cuéntanos sobre tu experiencia profesional..."
                                {...register('biography')}
                            />
                            {errors.biography && (
                                <p className="mt-2 text-xs font-bold text-red-500 animate-fade-in">{errors.biography.message}</p>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Preferencias */}
            <div className="bg-gray-50 dark:bg-navy-800/50 p-8 rounded-[32px] border border-gray-100 dark:border-navy-700/50 transition-colors">
                <h3 className="text-xl font-black text-navy-700 dark:text-white mb-6 uppercase tracking-tighter">Preferencias</h3>
                <div className="space-y-6">
                    <Select
                        label="Idioma preferido"
                        options={languageOptions}
                        error={errors.language_preference?.message}
                        {...register('language_preference')}
                        className="dark:bg-navy-900 border-none rounded-xl"
                    />
                    <div className="space-y-4">
                        <label className="flex items-center gap-3 group cursor-pointer">
                            <div className="relative flex items-center">
                                <input
                                    type="checkbox"
                                    className="w-5 h-5 text-primary-600 bg-white dark:bg-navy-900 border-gray-300 dark:border-navy-700 rounded-lg focus:ring-primary-500 transition-all"
                                    {...register('receive_notifications')}
                                />
                            </div>
                            <span className="text-sm font-bold text-navy-600 dark:text-gray-400 group-hover:text-primary-500 transition-colors">Recibir notificaciones del sistema</span>
                        </label>
                        <label className="flex items-center gap-3 group cursor-pointer">
                            <div className="relative flex items-center">
                                <input
                                    type="checkbox"
                                    className="w-5 h-5 text-primary-600 bg-white dark:bg-navy-900 border-gray-300 dark:border-navy-700 rounded-lg focus:ring-primary-500 transition-all"
                                    {...register('receive_promotions')}
                                />
                            </div>
                            <span className="text-sm font-bold text-navy-600 dark:text-gray-400 group-hover:text-primary-500 transition-colors">Recibir ofertas y promociones</span>
                        </label>
                    </div>
                </div>
            </div>

            <div className="flex justify-end pt-4">
                <Button type="submit" variant="primary" isLoading={isLoading} className="px-12 py-6 rounded-2xl font-black text-lg shadow-xl shadow-primary-500/20">
                    Guardar Cambios
                </Button>
            </div>
        </form>
    );
};

ProfileForm.displayName = 'ProfileForm';
