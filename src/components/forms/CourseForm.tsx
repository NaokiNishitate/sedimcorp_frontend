'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { useForm, useFieldArray, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Button } from '@/components/ui/Button';
import { Alert } from '@/components/ui/Alert';
import { Course, Category, User, CertificateTemplate } from '@/types';
import { Plus, Trash2, AlertCircle, UserPlus, FolderPlus } from 'lucide-react';
import { Modal } from '@/components/ui/Modal';
import { RegisterForm } from '@/components/forms/RegisterForm';
import { coursesAPI } from '@/services/api/courses.api';
import { usersAPI } from '@/services/api/users.api';
import toast from 'react-hot-toast';

const lessonSchema = z.object({
    title: z.string().min(1, 'El título de la lección es requerido'),
    description: z.string().nullable().optional(),
    order: z.number().min(1),
    duration_minutes: z.number().min(1, 'La duración mínima es 1 minuto'),
});

const moduleSchema = z.object({
    title: z.string().min(1, 'El título del módulo es requerido'),
    description: z.string().nullable().optional(),
    order: z.number().min(0),
    duration_hours: z.number().min(0.5, 'La duración mínima es 0.5 horas'),
    lessons: z.array(lessonSchema).optional(),
});

const LessonsFieldArray = ({ moduleIndex, control, register, errors }: any) => {
    const { fields, append, remove } = useFieldArray({
        control,
        name: `modules.${moduleIndex}.lessons`,
    });

    return (
        <div className="mt-4 pl-6 border-l-2 border-primary-100 dark:border-navy-700 space-y-4">
            <div className="flex justify-between items-center">
                <h4 className="text-sm font-bold text-navy-700 dark:text-navy-200 uppercase tracking-wider">Lecciones</h4>
                <Button
                    type="button"
                    variant="ghost"
                    size="xs"
                    onClick={() => append({ title: '', order: fields.length + 1, duration_minutes: 15 })}
                    leftIcon={<Plus className="w-3 h-3" />}
                    className="text-primary-600 hover:text-primary-700 p-1 h-auto"
                >
                    Agregar lección
                </Button>
            </div>

            {fields.length === 0 && (
                <p className="text-xs text-gray-400 italic py-2">No hay lecciones en este módulo</p>
            )}

            {fields.map((field, index) => (
                <div key={field.id} className="bg-gray-50/50 dark:bg-navy-800/30 p-4 rounded-xl relative group border border-transparent hover:border-gray-200 dark:hover:border-navy-600 transition-all">
                    <button
                        type="button"
                        onClick={() => remove(index)}
                        className="absolute top-2 right-2 text-gray-300 hover:text-red-500 transition-colors"
                    >
                        <Trash2 className="w-4 h-4" />
                    </button>
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                        <div className="md:col-span-8">
                            <Input
                                label={`Lección ${index + 1}`}
                                placeholder="Nombre de la lección"
                                error={errors.modules?.[moduleIndex]?.lessons?.[index]?.title?.message}
                                {...register(`modules.${moduleIndex}.lessons.${index}.title`)}
                                className="h-9 text-sm"
                            />
                        </div>
                        <div className="md:col-span-4">
                            <Input
                                label="Minutos"
                                type="number"
                                error={errors.modules?.[moduleIndex]?.lessons?.[index]?.duration_minutes?.message}
                                {...register(`modules.${moduleIndex}.lessons.${index}.duration_minutes`, { valueAsNumber: true })}
                                className="h-9 text-sm"
                            />
                        </div>
                        <input type="hidden" {...register(`modules.${moduleIndex}.lessons.${index}.order`)} value={index + 1} />
                    </div>
                </div>
            ))}
        </div>
    );
};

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
    onRefreshData?: () => Promise<void>;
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
    onRefreshData,
    isLoading = false,
    error,
}) => {
    const router = useRouter();
    const [isInstructorModalOpen, setIsInstructorModalOpen] = React.useState(false);
    const [isCoordinatorModalOpen, setIsCoordinatorModalOpen] = React.useState(false);
    const [isCategoryModalOpen, setIsCategoryModalOpen] = React.useState(false);
    const [isQuickCreating, setIsQuickCreating] = React.useState(false);
    const [newCategoryName, setNewCategoryName] = React.useState('');

    // Helpers para formatear fechas desde el backend (que usa DD/MM/YYYY)
    const formatToDateInput = (dateStr: string | undefined | null) => {
        if (!dateStr) return '';
        if (/^\d{4}-\d{2}-\d{2}/.test(dateStr)) return dateStr.substring(0, 10);
        const match = dateStr.match(/^(\d{2})\/(\d{2})\/(\d{4})/);
        return match ? `${match[3]}-${match[2]}-${match[1]}` : '';
    };

    const formatToDateTimeLocalInput = (dateStr: string | undefined | null) => {
        if (!dateStr) return '';
        if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(dateStr)) return dateStr.substring(0, 16);
        const match = dateStr.match(/^(\d{2})\/(\d{2})\/(\d{4})\s(\d{2}):(\d{2})/);
        return match ? `${match[3]}-${match[2]}-${match[1]}T${match[4]}:${match[5]}` : '';
    };

    const {
        register,
        control,
        handleSubmit,
        setValue,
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
            start_date: formatToDateInput(initialData?.start_date),
            end_date: formatToDateInput(initialData?.end_date),
            enrollment_start: formatToDateTimeLocalInput(initialData?.enrollment_start),
            enrollment_end: formatToDateTimeLocalInput(initialData?.enrollment_end),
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
                lessons: (m as any).lessons?.map((l: any) => ({
                    title: l.title,
                    description: l.description || '',
                    order: l.order,
                    duration_minutes: l.duration_minutes,
                })) || [],
            })) || [],
        },
    });

    const { fields, append, remove } = useFieldArray({
        control,
        name: 'modules',
    });

    const handleQuickCategory = async () => {
        if (!newCategoryName.trim()) return;
        setIsQuickCreating(true);
        try {
            const newCat = await coursesAPI.createCategory({ name: newCategoryName });
            toast.success('Categoría creada');
            setNewCategoryName('');
            setIsCategoryModalOpen(false);
            if (onRefreshData) await onRefreshData();
            setValue('category_id', newCat.id);
        } catch (err) {
            toast.error('Error al crear categoría');
        } finally {
            setIsQuickCreating(false);
        }
    };

    const handleQuickInstructor = async (data: any) => {
        setIsQuickCreating(true);
        try {
            const newInstructor = await usersAPI.adminCreateUser({
                ...data,
                user_type: 'INSTRUCTOR'
            });
            toast.success('Instructor creado');
            setIsInstructorModalOpen(false);
            if (onRefreshData) await onRefreshData();
            setValue('instructor_ids', [newInstructor.id]);
        } catch (err) {
            toast.error('Error al crear instructor');
        } finally {
            setIsQuickCreating(false);
        }
    };

    const handleQuickCoordinator = async (data: any) => {
        setIsQuickCreating(true);
        try {
            const newCoordinator = await usersAPI.adminCreateUser({
                ...data,
                user_type: 'STAFF'
            });
            toast.success('Coordinador creado');
            setIsCoordinatorModalOpen(false);
            if (onRefreshData) await onRefreshData();
            setValue('coordinator_id', newCoordinator.id);
        } catch (err) {
            toast.error('Error al crear coordinador');
        } finally {
            setIsQuickCreating(false);
        }
    };

    const categoryOptions = [
        { value: '', label: 'Seleccione una categoría' },
        ...(Array.isArray(categories) ? categories.map(c => ({ value: c.id, label: c.name })) : []),
    ];

    const coordinatorOptions = [
        { value: '', label: 'Seleccione un coordinador' },
        ...coordinators.map(c => ({ 
            value: c.id, 
            label: `${c.full_name || `${c.first_name} ${c.last_name}`.trim() || c.email} (${c.user_type === 'ADMIN' ? 'Admin' : 'Coordinador'})`
        })),
    ];

    const instructorOptions = instructors.map(i => ({ 
        value: i.id, 
        label: i.full_name || `${i.first_name} ${i.last_name}`.trim() || i.email 
    }));

    const templateOptions = [
        { value: '', label: 'Sin plantilla específica' },
        ...templates.map(t => ({ value: t.id, label: t.name })),
    ];

    return (
        <>
            <form 
                onSubmit={handleSubmit((data) => {
                    // Formatear fechas para el backend (DateTimeField / DateField)
                    // Usamos toISOString() para asegurar compatibilidad total con Django
                    const formattedData = {
                        ...data,
                        enrollment_start: data.enrollment_start ? new Date(data.enrollment_start).toISOString() : null,
                        enrollment_end: data.enrollment_end ? new Date(data.enrollment_end).toISOString() : null,
                        certificate_template_id: data.certificate_template_id || null,
                        modules: data.modules?.map((m: any, index: number) => ({
                            ...m,
                            order: index + 1
                        }))
                    };
                    onSubmit(formattedData as any);
                })} 
                className="space-y-6"
            >
                {error && (
                    <Alert variant="error">
                        <AlertCircle className="w-4 h-4" />
                        <span>{error}</span>
                    </Alert>
                )}

                {/* Información básica */}
                <div className="bg-gray-50 dark:bg-navy-800/50 p-6 rounded-2xl border border-gray-100 dark:border-navy-700 transition-colors">
                    <h3 className="text-lg font-bold text-navy-800 dark:text-white mb-6 uppercase tracking-wider text-xs">Información Básica</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                        <div className="flex items-end gap-2">
                            <div className="flex-1">
                                <Select
                                    label="Categoría"
                                    options={categoryOptions}
                                    error={errors.category_id?.message}
                                    {...register('category_id')}
                                />
                            </div>
                            <Button
                                type="button"
                                variant="outline"
                                className="mb-[2px] p-2 dark:border-navy-700 dark:hover:bg-navy-800 transition-colors"
                                onClick={() => setIsCategoryModalOpen(true)}
                                title="Nueva Categoría"
                            >
                                <FolderPlus className="w-5 h-5" />
                            </Button>
                        </div>
                        <div className="flex items-end gap-2">
                            <div className="flex-1">
                                <Select
                                    label="Coordinador Académico"
                                    options={coordinatorOptions}
                                    error={errors.coordinator_id?.message}
                                    {...register('coordinator_id')}
                                />
                            </div>
                            <Button
                                type="button"
                                variant="outline"
                                className="mb-[2px] p-2 dark:border-navy-700 dark:hover:bg-navy-800 transition-colors"
                                onClick={() => setIsCoordinatorModalOpen(true)}
                                title="Nuevo Coordinador"
                            >
                                <UserPlus className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                            </Button>
                        </div>
                        <div className="flex items-end gap-2">
                            <div className="flex-1">
                                <Select
                                    label="Instructor Principal"
                                    options={[{ value: '', label: 'Seleccione un instructor' }, ...instructorOptions]}
                                    error={errors.instructor_ids?.message}
                                    onChange={(e) => {
                                        const val = e.target.value;
                                        setValue('instructor_ids', val ? [val] : []);
                                    }}
                                    defaultValue={initialData?.instructors?.[0]?.id || ''}
                                />
                            </div>
                            <Button
                                type="button"
                                variant="outline"
                                className="mb-[2px] p-2 dark:border-navy-700 dark:hover:bg-navy-800 transition-colors"
                                onClick={() => setIsInstructorModalOpen(true)}
                                title="Nuevo Instructor"
                            >
                                <UserPlus className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                            </Button>
                        </div>
                        <Select
                            label="Plantilla de Certificado"
                            options={templateOptions}
                            error={errors.certificate_template_id?.message}
                            {...register('certificate_template_id', {
                                setValueAs: (v) => v === '' ? null : v
                            })}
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
                <div className="bg-gray-50 dark:bg-navy-800/50 p-6 rounded-2xl border border-gray-100 dark:border-navy-700 transition-colors">
                    <h3 className="text-lg font-bold text-navy-800 dark:text-white mb-6 uppercase tracking-wider text-xs">Descripciones</h3>
                    <div className="space-y-6">
                        <Input
                            label="Descripción corta"
                            placeholder="Breve descripción del curso"
                            error={errors.short_description?.message}
                            {...register('short_description')}
                        />
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-navy-300 mb-1">Descripción completa</label>
                            <textarea
                                className="w-full p-4 bg-white dark:bg-navy-900 border border-gray-300 dark:border-navy-700 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all outline-none text-gray-700 dark:text-white"
                                rows={5}
                                placeholder="Descripción detallada del curso"
                                {...register('description')}
                            />
                            {errors.description && (
                                <p className="mt-1 text-sm text-red-500">{errors.description.message}</p>
                            )}
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-navy-300 mb-1">Objetivos</label>
                            <textarea
                                className="w-full p-4 bg-white dark:bg-navy-900 border border-gray-300 dark:border-navy-700 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all outline-none text-gray-700 dark:text-white"
                                rows={4}
                                placeholder="Objetivos del curso"
                                {...register('objectives')}
                            />
                            {errors.objectives && (
                                <p className="mt-1 text-sm text-red-500">{errors.objectives.message}</p>
                            )}
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-navy-300 mb-1">Requisitos (opcional)</label>
                            <textarea
                                className="w-full p-4 bg-white dark:bg-navy-900 border border-gray-300 dark:border-navy-700 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all outline-none text-gray-700 dark:text-white"
                                rows={3}
                                placeholder="Requisitos previos"
                                {...register('requirements')}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-navy-300 mb-1">Público objetivo (opcional)</label>
                            <textarea
                                className="w-full p-4 bg-white dark:bg-navy-900 border border-gray-300 dark:border-navy-700 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all outline-none text-gray-700 dark:text-white"
                                rows={3}
                                placeholder="¿A quién va dirigido?"
                                {...register('target_audience')}
                            />
                        </div>
                    </div>
                </div>

                {/* Duración y capacidad */}
                <div className="bg-gray-50 dark:bg-navy-800/50 p-6 rounded-2xl border border-gray-100 dark:border-navy-700 transition-colors">
                    <h3 className="text-lg font-bold text-navy-800 dark:text-white mb-6 uppercase tracking-wider text-xs">Duración y Capacidad</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                <div className="bg-gray-50 dark:bg-navy-800/50 p-6 rounded-2xl border border-gray-100 dark:border-navy-700 transition-colors">
                    <h3 className="text-lg font-bold text-navy-800 dark:text-white mb-6 uppercase tracking-wider text-xs">Fechas</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                            type="datetime-local"
                            error={errors.enrollment_start?.message}
                            {...register('enrollment_start')}
                        />
                        <Input
                            label="Fin de inscripciones"
                            type="datetime-local"
                            error={errors.enrollment_end?.message}
                            {...register('enrollment_end')}
                        />
                    </div>
                </div>

                {/* Precios */}
                <div className="bg-gray-50 dark:bg-navy-800/50 p-6 rounded-2xl border border-gray-100 dark:border-navy-700 transition-colors">
                    <h3 className="text-lg font-bold text-navy-800 dark:text-white mb-6 uppercase tracking-wider text-xs">Precios</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Input
                            label="Precio regular"
                            type="number"
                            step="0.01"
                            error={errors.price?.message}
                            {...register('price', { valueAsNumber: true })}
                        />
                        <Input
                            label="Precio con descuento (opcional)"
                            type="number"
                            step="0.01"
                            error={errors.discount_price?.message}
                            {...register('discount_price', { 
                                setValueAs(v) {
                                    return v === '' ? undefined : Number(v);
                                }
                            })}
                        />
                    </div>
                </div>

                {/* Módulos */}
                <div className="bg-gray-50 dark:bg-navy-800/50 p-6 rounded-2xl border border-gray-100 dark:border-navy-700 transition-colors">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-lg font-bold text-navy-800 dark:text-white uppercase tracking-wider text-xs">Módulos del Curso</h3>
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => append({ title: '', description: '', order: fields.length + 1, duration_hours: 1 })}
                            leftIcon={<Plus className="w-4 h-4" />}
                            className="dark:border-navy-700 dark:hover:bg-navy-800 transition-colors"
                        >
                            Agregar módulo
                        </Button>
                    </div>

                    {fields.length === 0 && (
                        <p className="text-center text-gray-500 dark:text-navy-400 py-8 border-2 border-dashed border-gray-200 dark:border-navy-800 rounded-2xl">
                            No hay módulos agregados
                        </p>
                    )}

                    {fields.map((field, index) => (
                        <div key={field.id} className="bg-white dark:bg-navy-900/50 border border-gray-200 dark:border-navy-800 rounded-2xl p-6 mb-6 relative group transition-all">
                            <button
                                type="button"
                                onClick={() => remove(index)}
                                className="absolute top-4 right-4 text-gray-400 hover:text-red-500 transition-colors"
                            >
                                <Trash2 className="w-5 h-5" />
                            </button>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <Input
                                    label={`Título del módulo ${index + 1}`}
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
                                    <label className="block text-sm font-medium text-gray-700 dark:text-navy-300 mb-1">Descripción</label>
                                    <textarea
                                        className="w-full p-4 bg-white dark:bg-navy-900 border border-gray-300 dark:border-navy-700 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all outline-none text-gray-700 dark:text-white"
                                        rows={2}
                                        {...register(`modules.${index}.description`)}
                                    />
                                </div>
                                <input type="hidden" {...register(`modules.${index}.order`)} value={index + 1} />
                                
                                <div className="md:col-span-2">
                                    <LessonsFieldArray 
                                        moduleIndex={index} 
                                        control={control} 
                                        register={register} 
                                        errors={errors} 
                                    />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Opciones adicionales */}
                <div className="bg-gray-50 dark:bg-navy-800/50 p-6 rounded-2xl border border-gray-100 dark:border-navy-700 transition-colors">
                    <h3 className="text-lg font-bold text-navy-800 dark:text-white mb-6 uppercase tracking-wider text-xs">Opciones Adicionales</h3>
                    <div className="space-y-4">
                        <label className="flex items-center gap-3 p-3 rounded-xl hover:bg-white dark:hover:bg-navy-800 transition-colors cursor-pointer group">
                            <input
                                type="checkbox"
                                className="w-5 h-5 text-primary-600 rounded-lg border-gray-300 dark:border-navy-700 bg-white dark:bg-navy-900 focus:ring-primary-500 transition-all"
                                {...register('is_featured')}
                            />
                            <span className="text-sm font-medium text-gray-700 dark:text-navy-300 group-hover:text-navy-800 dark:group-hover:text-white transition-colors">
                                Marcar como curso destacado
                            </span>
                        </label>
                        <label className="flex items-center gap-3 p-3 rounded-xl hover:bg-white dark:hover:bg-navy-800 transition-colors cursor-pointer group">
                            <input
                                type="checkbox"
                                className="w-5 h-5 text-primary-600 rounded-lg border-gray-300 dark:border-navy-700 bg-white dark:bg-navy-900 focus:ring-primary-500 transition-all"
                                {...register('is_certifiable')}
                            />
                            <span className="text-sm font-medium text-gray-700 dark:text-navy-300 group-hover:text-navy-800 dark:group-hover:text-white transition-colors">
                                Otorga certificado
                            </span>
                        </label>
                    </div>
                </div>

                <div className="flex justify-end gap-4 pt-6">
                    <Button 
                        type="button" 
                        variant="ghost" 
                        onClick={() => router.back()}
                        className="dark:text-navy-400 dark:hover:text-white transition-colors"
                    >
                        Cancelar
                    </Button>
                    <Button 
                        type="submit" 
                        variant="primary" 
                        isLoading={isLoading}
                        className="px-8 h-12 rounded-xl font-bold shadow-lg shadow-primary-500/20"
                    >
                        {initialData?.id ? 'Guardar Cambios' : 'Crear Curso'}
                    </Button>
                </div>
            </form>

            {/* Modal de Categoría Rápida */}
            <Modal
                isOpen={isCategoryModalOpen}
                onClose={() => setIsCategoryModalOpen(false)}
                title="Crear Nueva Categoría"
            >
                <div className="space-y-4">
                    <Input
                        label="Nombre de la categoría"
                        value={newCategoryName}
                        onChange={(e) => setNewCategoryName(e.target.value)}
                        placeholder="Ej: Programación"
                    />
                    <div className="flex justify-end gap-2">
                        <Button variant="ghost" onClick={() => setIsCategoryModalOpen(false)}>Cancelar</Button>
                        <Button variant="primary" onClick={handleQuickCategory} isLoading={isQuickCreating}>Crear</Button>
                    </div>
                </div>
            </Modal>

            {/* Modal de Instructor Rápido */}
            <Modal
                isOpen={isInstructorModalOpen}
                onClose={() => setIsInstructorModalOpen(false)}
                title="Crear Nuevo Instructor"
            >
                <div className="max-h-[80vh] overflow-y-auto p-1">
                    <RegisterForm 
                        onSubmit={handleQuickInstructor} 
                        isLoading={isQuickCreating}
                    />
                </div>
            </Modal>

            {/* Modal de Coordinador Rápido */}
            <Modal
                isOpen={isCoordinatorModalOpen}
                onClose={() => setIsCoordinatorModalOpen(false)}
                title="Crear Nuevo Coordinador"
            >
                <div className="max-h-[80vh] overflow-y-auto p-1">
                    <RegisterForm 
                        onSubmit={handleQuickCoordinator} 
                        isLoading={isQuickCreating}
                    />
                </div>
            </Modal>
        </>
    );
};

CourseForm.displayName = 'CourseForm';
