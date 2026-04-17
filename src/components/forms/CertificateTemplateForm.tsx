'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Button } from '@/components/ui/Button';
import { Alert } from '@/components/ui/Alert';
import { CertificateTemplate } from '@/types';
import { AlertCircle } from 'lucide-react';

const templateSchema = z.object({
    name: z.string().min(1, 'El nombre es requerido'),
    code: z.string().min(1, 'El código es requerido'),
    description: z.string().optional(),
    orientation: z.enum(['PORTRAIT', 'LANDSCAPE']),
    paper_size: z.enum(['A4', 'A5', 'LETTER', 'LEGAL']),
    margin_top: z.number().min(0).default(20),
    margin_bottom: z.number().min(0).default(20),
    margin_left: z.number().min(0).default(20),
    margin_right: z.number().min(0).default(20),
    name_font_size: z.number().min(10, 'Mínimo 10px').max(100, 'Máximo 100px'),
    name_font_color: z.string().regex(/^#[0-9A-F]{6}$/i, 'Color hexadecimal no válido'),
    course_font_size: z.number().min(10, 'Mínimo 10px').max(100, 'Máximo 100px'),
    date_font_size: z.number().min(8, 'Mínimo 8px').max(50, 'Máximo 50px'),
    qr_size: z.number().min(50, 'Mínimo 50px').max(300, 'Máximo 300px'),
    default_text: z.string().optional(),
    is_active: z.boolean().default(true),
});

type TemplateFormData = z.infer<typeof templateSchema>;

interface CertificateTemplateFormProps {
    initialData?: Partial<CertificateTemplate>;
    onSubmit: (data: TemplateFormData) => Promise<void>;
    isLoading?: boolean;
    error?: string | null;
}

const orientationOptions = [
    { value: 'PORTRAIT', label: 'Vertical' },
    { value: 'LANDSCAPE', label: 'Horizontal' },
];

const paperSizeOptions = [
    { value: 'A4', label: 'A4' },
    { value: 'A5', label: 'A5' },
    { value: 'LETTER', label: 'Carta' },
    { value: 'LEGAL', label: 'Oficio' },
];

export const CertificateTemplateForm: React.FC<CertificateTemplateFormProps> = ({
    initialData,
    onSubmit,
    isLoading = false,
    error,
}) => {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<TemplateFormData>({
        resolver: zodResolver(templateSchema) as any,
        defaultValues: {
            name: initialData?.name || '',
            code: initialData?.code || '',
            description: initialData?.description || '',
            orientation: initialData?.orientation || 'LANDSCAPE',
            paper_size: initialData?.paper_size || 'A4',
            margin_top: initialData?.margin_top || 20,
            margin_bottom: initialData?.margin_bottom || 20,
            margin_left: initialData?.margin_left || 20,
            margin_right: initialData?.margin_right || 20,
            name_font_size: initialData?.name_font_size || 48,
            name_font_color: initialData?.name_font_color || '#000000',
            course_font_size: initialData?.course_font_size || 24,
            date_font_size: initialData?.date_font_size || 18,
            qr_size: initialData?.qr_size || 100,
            default_text: initialData?.default_text || 'Otorga el presente certificado a:',
            is_active: initialData?.is_active !== false,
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

            {/* Información básica */}
            <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Información Básica</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                        label="Nombre de la plantilla"
                        placeholder="Plantilla Estándar"
                        error={errors.name?.message}
                        {...register('name')}
                    />
                    <Input
                        label="Código"
                        placeholder="TMP-001"
                        error={errors.code?.message}
                        {...register('code')}
                    />
                    <div className="md:col-span-2">
                        <Input
                            label="Descripción (opcional)"
                            placeholder="Descripción de la plantilla"
                            error={errors.description?.message}
                            {...register('description')}
                        />
                    </div>
                </div>
            </div>

            {/* Configuración de página */}
            <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Configuración de Página y Márgenes</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="col-span-2">
                        <Select
                            label="Orientación"
                            options={orientationOptions}
                            error={errors.orientation?.message}
                            {...register('orientation')}
                        />
                    </div>
                    <div className="col-span-2">
                        <Select
                            label="Tamaño de papel"
                            options={paperSizeOptions}
                            error={errors.paper_size?.message}
                            {...register('paper_size')}
                        />
                    </div>
                    <Input
                        label="Márgen Sup. (px)"
                        type="number"
                        error={errors.margin_top?.message}
                        {...register('margin_top', { valueAsNumber: true })}
                    />
                    <Input
                        label="Márgen Inf. (px)"
                        type="number"
                        error={errors.margin_bottom?.message}
                        {...register('margin_bottom', { valueAsNumber: true })}
                    />
                    <Input
                        label="Márgen Izq. (px)"
                        type="number"
                        error={errors.margin_left?.message}
                        {...register('margin_left', { valueAsNumber: true })}
                    />
                    <Input
                        label="Márgen Der. (px)"
                        type="number"
                        error={errors.margin_right?.message}
                        {...register('margin_right', { valueAsNumber: true })}
                    />
                </div>
            </div>

            {/* Configuración de texto */}
            <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Configuración de Texto</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                        label="Tamaño fuente del nombre"
                        type="number"
                        error={errors.name_font_size?.message}
                        {...register('name_font_size', { valueAsNumber: true })}
                    />
                    <Input
                        label="Color del nombre"
                        type="color"
                        error={errors.name_font_color?.message}
                        {...register('name_font_color')}
                    />
                    <Input
                        label="Tamaño fuente del curso"
                        type="number"
                        error={errors.course_font_size?.message}
                        {...register('course_font_size', { valueAsNumber: true })}
                    />
                    <Input
                        label="Tamaño fuente de la fecha"
                        type="number"
                        error={errors.date_font_size?.message}
                        {...register('date_font_size', { valueAsNumber: true })}
                    />
                    <Input
                        label="Tamaño del código QR"
                        type="number"
                        error={errors.qr_size?.message}
                        {...register('qr_size', { valueAsNumber: true })}
                    />
                    <div className="md:col-span-2">
                        <Input
                            label="Texto por defecto"
                            placeholder="Texto que aparece antes del nombre"
                            error={errors.default_text?.message}
                            {...register('default_text')}
                        />
                    </div>
                </div>
            </div>

            {/* Estado */}
            <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Estado</h3>
                <label className="flex items-center gap-2">
                    <input
                        type="checkbox"
                        className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
                        {...register('is_active')}
                    />
                    <span className="text-sm text-gray-700">Plantilla activa</span>
                </label>
            </div>

            <div className="flex justify-end gap-3">
                <Button type="submit" variant="primary" isLoading={isLoading}>
                    {initialData?.id ? 'Actualizar Plantilla' : 'Crear Plantilla'}
                </Button>
            </div>
        </form>
    );
};

CertificateTemplateForm.displayName = 'CertificateTemplateForm';
