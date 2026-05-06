'use client';

import React from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Button } from '@/components/ui/Button';
import { Alert } from '@/components/ui/Alert';
import { Course, Category, User, CertificateTemplate } from '@/types';
import { Plus, Trash2, AlertCircle } from 'lucide-react';

const moduleSchema = z.object({
    title: z.string().min(1, 'El título del módulo es requerido'),
    description: z.string().nullable().optional(),
    order: z.number().min(0),
    duration_hours: z.number().min(0.5, 'La duración mínima es 0.5 horas'),
});

const courseSchema = z.object({
    code: z.string().min(1, 'El código es requerido'),
    title: z.string().min(1, 'El título es requerido'),
    category_id: z.string().min(1, 'La categoría es requerida'),
    coordinator_id: z.string().min(1, 'El coordinador es requerido'),
    instructor_ids: z.array(z.string()).min(1, 'Al menos un instructor es requerido'),
    certificate_template_id: z.string().optional(),
    description: z.string().min(1, 'La descripción es requerida'),
    short_description: z.string().min(1, 'La descripción corta es requerida'),
    objectives: z.string().min(1, 'Los objetivos son requeridos'),
    requirements: z.string().optional(),
    target_audience: z.string().optional(),
    difficulty: z.enum(['BASIC', 'INTERMEDIATE', 'ADVANCED', 'SPECIALIZED']),
    modality: z.enum(['ONLINE', 'ONLINE_ASYNC', 'PRESENTIAL', 'MIXED']),
    duration_hours: z.preprocess((val) => (val === '' ? undefined : Number(val)), z.number().min(1, 'La duración en horas es requerida')),
    duration_weeks: z.preprocess((val) => (val === '' ? undefined : Number(val)), z.number().min(1, 'La duración en semanas es requerida')),
    max_participants: z.preprocess((val) => (val === '' ? undefined : Number(val)), z.number().min(1, 'El máximo de participantes es requerido')),
    min_participants: z.preprocess((val) => (val === '' ? undefined : Number(val)), z.number().min(1, 'El mínimo de participantes es requerido')),
    start_date: z.string().min(1, 'La fecha de inicio es requerida'),
    end_date: z.string().min(1, 'La fecha de fin es requerida'),
    enrollment_start: z.string().min(1, 'El inicio de inscripciones es requerido'),
    enrollment_end: z.string().min(1, 'El fin de inscripciones es requerido'),
    price: z.preprocess((val) => (val === '' ? undefined : Number(val)), z.number().min(0, 'El precio debe ser mayor o igual a 0')),
    discount_price: z.preprocess((val) => (val === '' || val === undefined || val === null ? undefined : Number(val)), z.number().min(0).optional()),
    status: z.enum(['DRAFT', 'PUBLISHED', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED']),
    is_featured: z.boolean().default(false),
    is_certifiable: z.boolean().default(true),
    modules: z.array(moduleSchema).optional(),
});

type CourseFormData = z.infer<typeof courseSchema>;

interface CourseFormProps {
    initialData?: Partial<Course>;
    categories: Category[];
    coordinators?: User[];
    instructors?: User[];
    templates?: CertificateTemplate[];
    onSubmit: (data: CourseFormData) => Promise<void>;
    isLoading?: boolean;
    error?: string | null;
}

const difficultyOptions = [
    { value: 'BASIC', label: 'Básico' },
    { value: 'INTERMEDIATE', label: 'Intermedio' },
    { value: 'ADVANCED', label: 'Avanzado' },
    { value: 'SPECIALIZED', label: 'Especializado' },
];

const modalityOptions = [
    { value: 'ONLINE', label: 'En línea (Síncrono)' },
    { value: 'ONLINE_ASYNC', label: 'En línea (Asíncrono)' },
    { value: 'PRESENTIAL', label: 'Presencial' },
    { value: 'MIXED', label: 'Mixto' },
];

const statusOptions = [
    { value: 'DRAFT', label: 'Borrador' },
    { value: 'PUBLISHED', label: 'Publicado' },
    { value: 'IN_PROGRESS', label: 'En progreso' },
    { value: 'COMPLETED', label: 'Finalizado' },
    { value: 'CANCELLED', label: 'Cancelado' },
];

export const CourseForm: React.FC<CourseFormProps> = ({
    initialData,
    categories,
    coordinators = [],
    instructors = [],
    templates = [],
    onSubmit,
    isLoading = false,
    error,
}) => {
    const {
        register,
        control,
        handleSubmit,
        formState: { errors },
    } = useForm<CourseFormData>({
        resolver: zodResolver(courseSchema) as any,
        defaultValues: {
            code: initialData?.code || '',
            title: initialData?.title || '',
            category_id: initialData?.category?.id || (initialData as any)?.category_id || '',
            coordinator_id: initialData?.coordinator?.id || (initialData as any)?.coordinator_id || '',
            instructor_ids: initialData?.instructors?.map(i => i.id) || (initialData as any)?.instructor_ids || [],
            certificate_template_id: (initialData as any)?.certificate_template?.id || (initialData as any)?.certificate_template_id || '',
            description: initialData?.description || '',
            short_description: initialData?.short_description || '',
            objectives: initialData?.objectives || '',
            requirements: initialData?.requirements || '',
            target_audience: initialData?.target_audience || '',
            difficulty: initialData?.difficulty || 'INTERMEDIATE',
            modality: initialData?.modality || 'ONLINE',
            duration_hours: initialData?.duration_hours || undefined,
            duration_weeks: initialData?.duration_weeks || undefined,
            max_participants: initialData?.max_participants || 30,
            min_participants: initialData?.min_participants || 5,
            start_date: initialData?.start_date ? initialData.start_date.split('T')[0] : '',
            end_date: initialData?.end_date ? initialData.end_date.split('T')[0] : '',
            enrollment_start: initialData?.enrollment_start ? initialData.enrollment_start.split('T')[0] : '',
            enrollment_end: initialData?.enrollment_end ? initialData.enrollment_end.split('T')[0] : '',
            price: initialData?.price || undefined,
            discount_price: initialData?.discount_price || undefined,
            status: initialData?.status || 'DRAFT',
            is_featured: initialData?.is_featured || false,
            is_certifiable: initialData?.is_certifiable !== false,
            modules: initialData?.modules?.map(m => ({
                title: m.title,
                description: m.description || '',
                order: m.order,
                duration_hours: m.duration_hours,
            })) || [],
        },
    });

    const { fields, append, remove } = useFieldArray({
        control,
        name: 'modules',
    });

    const categoryOptions = [
        { value: '', label: 'Seleccione una categoría' },
        ...(Array.isArray(categories) ? categories.map(c => ({ value: c.id, label: c.name })) : []),
    ];

    const coordinatorOptions = [
        { value: '', label: 'Seleccione un coordinador' },
        ...coordinators.map(c => ({ value: c.id, label: `${c.first_name} ${c.last_name}` })),
    ];

    const instructorOptions = instructors.map(i => ({ value: i.id, label: `${i.first_name} ${i.last_name}` }));

    const templateOptions = [
        { value: '', label: 'Sin plantilla específica' },
        ...templates.map(t => ({ value: t.id, label: t.name })),
    ];

    return (
        <form onSubmit={handleSubmit((data) => onSubmit(data as CourseFormData))} className="space-y-6">
            {error && (
                <Alert variant="error">
                    <AlertCircle className="w-4 h-4" />
                    <span>{error}</span>
                </Alert>
            )}

            {/* Información básica */}
            <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Información Básica</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                        label="Código del curso"
                        placeholder="CUR-001"
                        error={errors.code?.message}
                        {...register('code')}
                    />
                    <Input
                        label="Título del curso"
                        placeholder="Nombre del curso"
                        error={errors.title?.message}
                        {...register('title')}
                    />
                    <Select
                        label="Categoría"
                        options={categoryOptions}
                        error={errors.category_id?.message}
                        {...register('category_id')}
                    />
                    <Select
                        label="Coordinador"
                        options={coordinatorOptions}
                        error={errors.coordinator_id?.message}
                        {...register('coordinator_id')}
                    />
                    <Select
                        label="Instructor Principal"
                        options={[{ value: '', label: 'Seleccione un instructor' }, ...instructorOptions]}
                        error={errors.instructor_ids?.message}
                        onChange={(e) => {
                            const val = e.target.value;
                            // Actualizar como array para el backend
                            register('instructor_ids').onChange({
                                target: {
                                    name: 'instructor_ids',
                                    value: val ? [val] : []
                                }
                            });
                        }}
                        defaultValue={initialData?.instructors?.[0]?.id || ''}
                    />
                    <Select
                        label="Plantilla de Certificado"
                        options={templateOptions}
                        error={errors.certificate_template_id?.message}
                        {...register('certificate_template_id')}
                    />
                    <Select
                        label="Dificultad"
                        options={difficultyOptions}
                        error={errors.difficulty?.message}
                        {...register('difficulty')}
                    />
                    <Select
                        label="Modalidad"
                        options={modalityOptions}
                        error={errors.modality?.message}
                        {...register('modality')}
                    />
                    <Select
                        label="Estado"
                        options={statusOptions}
                        error={errors.status?.message}
                        {...register('status')}
                    />
                </div>
            </div>

            {/* Descripciones */}
            <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Descripciones</h3>
                <div className="space-y-4">
                    <Input
                        label="Descripción corta"
                        placeholder="Breve descripción del curso"
                        error={errors.short_description?.message}
                        {...register('short_description')}
                    />
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Descripción completa</label>
                        <textarea
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                            rows={5}
                            placeholder="Descripción detallada del curso"
                            {...register('description')}
                        />
                        {errors.description && (
                            <p className="mt-1 text-sm text-red-500">{errors.description.message}</p>
                        )}
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Objetivos</label>
                        <textarea
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                            rows={4}
                            placeholder="Objetivos del curso"
                            {...register('objectives')}
                        />
                        {errors.objectives && (
                            <p className="mt-1 text-sm text-red-500">{errors.objectives.message}</p>
                        )}
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Requisitos (opcional)</label>
                        <textarea
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                            rows={3}
                            placeholder="Requisitos previos"
                            {...register('requirements')}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Público objetivo (opcional)</label>
                        <textarea
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                            rows={3}
                            placeholder="¿A quién va dirigido?"
                            {...register('target_audience')}
                        />
                    </div>
                </div>
            </div>

            {/* Duración y capacidad */}
            <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Duración y Capacidad</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                        label="Duración (horas)"
                        type="number"
                        step="0.5"
                        error={errors.duration_hours?.message}
                        {...register('duration_hours', { valueAsNumber: false })}
                    />
                    <Input
                        label="Duración (semanas)"
                        type="number"
                        error={errors.duration_weeks?.message}
                        {...register('duration_weeks', { valueAsNumber: false })}
                    />
                    <Input
                        label="Máximo participantes"
                        type="number"
                        error={errors.max_participants?.message}
                        {...register('max_participants', { valueAsNumber: false })}
                    />
                    <Input
                        label="Mínimo participantes"
                        type="number"
                        error={errors.min_participants?.message}
                        {...register('min_participants', { valueAsNumber: false })}
                    />
                </div>
            </div>

            {/* Fechas */}
            <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Fechas</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                        label="Fecha de inicio"
                        type="date"
                        error={errors.start_date?.message}
                        {...register('start_date')}
                    />
                    <Input
                        label="Fecha de fin"
                        type="date"
                        error={errors.end_date?.message}
                        {...register('end_date')}
                    />
                    <Input
                        label="Inicio de inscripciones"
                        type="date"
                        error={errors.enrollment_start?.message}
                        {...register('enrollment_start')}
                    />
                    <Input
                        label="Fin de inscripciones"
                        type="date"
                        error={errors.enrollment_end?.message}
                        {...register('enrollment_end')}
                    />
                </div>
            </div>

            {/* Precios */}
            <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Precios</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                        label="Precio regular"
                        type="number"
                        step="0.01"
                        error={errors.price?.message}
                        {...register('price', { valueAsNumber: false })}
                    />
                    <Input
                        label="Precio con descuento (opcional)"
                        type="number"
                        step="0.01"
                        error={errors.discount_price?.message}
                        {...register('discount_price')}
                    />
                </div>
            </div>

            {/* Módulos */}
            <div className="bg-gray-50 p-4 rounded-lg">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">Módulos del Curso</h3>
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => append({ title: '', description: '', order: fields.length + 1, duration_hours: 1 })}
                        leftIcon={<Plus className="w-4 h-4" />}
                    >
                        Agregar módulo
                    </Button>
                </div>

                {fields.length === 0 && (
                    <p className="text-center text-gray-500 py-4">No hay módulos agregados</p>
                )}

                {fields.map((field, index) => (
                    <div key={field.id} className="border border-gray-200 rounded-lg p-4 mb-4 relative">
                        <button
                            type="button"
                            onClick={() => remove(index)}
                            className="absolute top-2 right-2 text-red-500 hover:text-red-700"
                        >
                            <Trash2 className="w-4 h-4" />
                        </button>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Input
                                label="Título del módulo"
                                error={errors.modules?.[index]?.title?.message}
                                {...register(`modules.${index}.title`)}
                            />
                            <Input
                                label="Duración (horas)"
                                type="number"
                                step="0.5"
                                error={errors.modules?.[index]?.duration_hours?.message}
                                {...register(`modules.${index}.duration_hours`, { valueAsNumber: true })}
                            />
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Descripción</label>
                                <textarea
                                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                                    rows={2}
                                    {...register(`modules.${index}.description`)}
                                />
                            </div>
                            <input type="hidden" {...register(`modules.${index}.order`)} value={index + 1} />
                        </div>
                    </div>
                ))}
            </div>

            {/* Opciones adicionales */}
            <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Opciones Adicionales</h3>
                <div className="space-y-3">
                    <label className="flex items-center gap-2">
                        <input
                            type="checkbox"
                            className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
                            {...register('is_featured')}
                        />
                        <span className="text-sm text-gray-700">Marcar como curso destacado</span>
                    </label>
                    <label className="flex items-center gap-2">
                        <input
                            type="checkbox"
                            className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
                            {...register('is_certifiable')}
                        />
                        <span className="text-sm text-gray-700">Otorga certificado</span>
                    </label>
                </div>
            </div>

            <div className="flex justify-end gap-3">
                <Button type="submit" variant="primary" isLoading={isLoading}>
                    {initialData?.id ? 'Actualizar Curso' : 'Crear Curso'}
                </Button>
            </div>
        </form>
    );
};

CourseForm.displayName = 'CourseForm';
