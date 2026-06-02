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
import { AlertCircle, Upload, Image as ImageIcon, File as FileIcon, X } from 'lucide-react';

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
    background_image: z.any().optional(),
    template_file: z.any().optional(),
});

type TemplateFormData = z.infer<typeof templateSchema>;

interface CertificateTemplateFormProps {
    initialData?: Partial<CertificateTemplate>;
    onSubmit: (data: FormData) => Promise<void>;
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
    const [bgPreview, setBgPreview] = React.useState<string | null>(initialData?.background_image as string || null);
    const [fileName, setFileName] = React.useState<string | null>(null);

    const {
        register,
        handleSubmit,
        setValue,
        watch,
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

    const handleBgChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setValue('background_image', file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setBgPreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setValue('template_file', file);
            setFileName(file.name);
        }
    };

    const onFormSubmit = (data: TemplateFormData) => {
        const formData = new FormData();
        Object.entries(data).forEach(([key, value]) => {
            if (value !== undefined && value !== null) {
                if (key === 'background_image' || key === 'template_file') {
                    if (value instanceof File) {
                        formData.append(key, value);
                    }
                } else {
                    formData.append(key, String(value));
                }
            }
        });
        onSubmit(formData);
    };

    return (
        <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-8">
            {error && (
                <Alert variant="error">
                    <AlertCircle className="w-4 h-4" />
                    <span>{error}</span>
                </Alert>
            )}

            {/* Información básica */}
            <div className="bg-gray-50/50 dark:bg-navy-800/50 p-6 rounded-[24px] border border-gray-100 dark:border-navy-700 transition-colors">
                <h3 className="text-lg font-black text-navy-700 dark:text-white mb-6 tracking-tighter uppercase transition-colors">Información Básica</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Input
                        label="Nombre de la plantilla"
                        placeholder="Ej. Certificado de Excelencia"
                        error={errors.name?.message}
                        className="dark:bg-navy-900/50"
                        {...register('name')}
                    />
                    <Input
                        label="Código Identificador"
                        placeholder="Ej. CERT-2026-V1"
                        error={errors.code?.message}
                        className="dark:bg-navy-900/50"
                        {...register('code')}
                    />
                    <div className="md:col-span-2">
                        <Input
                            label="Descripción del Diseño"
                            placeholder="Breve descripción del propósito de esta plantilla..."
                            error={errors.description?.message}
                            className="dark:bg-navy-900/50"
                            {...register('description')}
                        />
                    </div>
                </div>
            </div>

            {/* Archivos y Multimedia */}
            <div className="bg-gray-50/50 dark:bg-navy-800/50 p-6 rounded-[24px] border border-gray-100 dark:border-navy-700 transition-colors">
                <h3 className="text-lg font-black text-navy-700 dark:text-white mb-6 tracking-tighter uppercase transition-colors">Archivos y Multimedia</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Imagen de Fondo */}
                    <div className="space-y-4">
                        <label className="block text-sm font-black text-navy-700 dark:text-white uppercase tracking-wider mb-2">Imagen de Fondo (JPG/PNG)</label>
                        <div 
                            className="relative group cursor-pointer h-48 rounded-3xl border-2 border-dashed border-gray-200 dark:border-navy-700 hover:border-primary-500 dark:hover:border-primary-500 bg-white dark:bg-navy-900/50 flex items-center justify-center transition-all overflow-hidden"
                            onClick={() => document.getElementById('bg-upload')?.click()}
                        >
                            {bgPreview ? (
                                <>
                                    <img src={bgPreview} alt="Preview" className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity" />
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="p-3 bg-white/90 dark:bg-navy-800/90 rounded-2xl shadow-xl transform group-hover:scale-110 transition-transform">
                                            <ImageIcon className="w-6 h-6 text-primary-500" />
                                        </div>
                                    </div>
                                    <button 
                                        type="button"
                                        onClick={(e) => { e.stopPropagation(); setBgPreview(null); setValue('background_image', null); }}
                                        className="absolute top-3 right-3 p-1.5 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                                    >
                                        <X className="w-4 h-4" />
                                    </button>
                                </>
                            ) : (
                                <div className="flex flex-col items-center justify-center w-full">
                                    <div className="p-4 bg-gray-50 dark:bg-navy-800 rounded-2xl mb-3 transition-colors group-hover:bg-primary-50 dark:group-hover:bg-primary-500/10">
                                        <Upload className="w-8 h-8 text-gray-400 dark:text-navy-500 group-hover:text-primary-500" />
                                    </div>
                                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Subir Imagen</p>
                                </div>
                            )}
                            <input id="bg-upload" type="file" className="hidden" accept="image/png, image/jpeg" onChange={handleBgChange} />
                        </div>
                    </div>

                    {/* Archivo de Plantilla */}
                    <div className="space-y-4">
                        <label className="block text-sm font-black text-navy-700 dark:text-white uppercase tracking-wider mb-2">Archivo de Diseño (HTML/PDF)</label>
                        <div 
                            className="relative group cursor-pointer h-48 rounded-3xl border-2 border-dashed border-gray-200 dark:border-navy-700 hover:border-primary-500 dark:hover:border-primary-500 bg-white dark:bg-navy-900/50 flex items-center justify-center transition-all overflow-hidden"
                            onClick={() => document.getElementById('file-upload')?.click()}
                        >
                            {fileName ? (
                                <div className="flex flex-col items-center justify-center w-full px-6">
                                    <div className="p-4 bg-primary-50 dark:bg-primary-500/10 rounded-2xl mb-3">
                                        <FileIcon className="w-8 h-8 text-primary-500" />
                                    </div>
                                    <p className="text-xs font-black text-navy-700 dark:text-white truncate max-w-full">{fileName}</p>
                                    <button 
                                        type="button"
                                        onClick={(e) => { e.stopPropagation(); setFileName(null); setValue('template_file', null); }}
                                        className="mt-3 text-[10px] font-black text-red-500 uppercase tracking-widest hover:underline"
                                    >
                                        Remover Archivo
                                    </button>
                                </div>
                            ) : (
                                <div className="flex flex-col items-center justify-center w-full">
                                    <div className="p-4 bg-gray-50 dark:bg-navy-800 rounded-2xl mb-3 transition-colors group-hover:bg-primary-50 dark:group-hover:bg-primary-500/10">
                                        <FileIcon className="w-8 h-8 text-gray-400 dark:text-navy-500 group-hover:text-primary-500" />
                                    </div>
                                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Subir Archivo</p>
                                </div>
                            )}
                            <input id="file-upload" type="file" className="hidden" accept=".html,.pdf" onChange={handleFileChange} />
                        </div>
                    </div>
                </div>
            </div>

            {/* Configuración de página */}
            <div className="bg-gray-50/50 dark:bg-navy-800/50 p-6 rounded-[24px] border border-gray-100 dark:border-navy-700 transition-colors">
                <h3 className="text-lg font-black text-navy-700 dark:text-white mb-6 tracking-tighter uppercase transition-colors">Página y Márgenes</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    <div className="col-span-2">
                        <Select
                            label="Orientación del Papel"
                            options={orientationOptions}
                            error={errors.orientation?.message}
                            className="dark:bg-navy-900/50"
                            {...register('orientation')}
                        />
                    </div>
                    <div className="col-span-2">
                        <Select
                            label="Tamaño Estándar"
                            options={paperSizeOptions}
                            error={errors.paper_size?.message}
                            className="dark:bg-navy-900/50"
                            {...register('paper_size')}
                        />
                    </div>
                    <Input
                        label="Margen Sup."
                        type="number"
                        error={errors.margin_top?.message}
                        className="dark:bg-navy-900/50"
                        {...register('margin_top', { valueAsNumber: true })}
                    />
                    <Input
                        label="Margen Inf."
                        type="number"
                        error={errors.margin_bottom?.message}
                        className="dark:bg-navy-900/50"
                        {...register('margin_bottom', { valueAsNumber: true })}
                    />
                    <Input
                        label="Margen Izq."
                        type="number"
                        error={errors.margin_left?.message}
                        className="dark:bg-navy-900/50"
                        {...register('margin_left', { valueAsNumber: true })}
                    />
                    <Input
                        label="Margen Der."
                        type="number"
                        error={errors.margin_right?.message}
                        className="dark:bg-navy-900/50"
                        {...register('margin_right', { valueAsNumber: true })}
                    />
                </div>
            </div>

            {/* Configuración de texto */}
            <div className="bg-gray-50/50 dark:bg-navy-800/50 p-6 rounded-[24px] border border-gray-100 dark:border-navy-700 transition-colors">
                <h3 className="text-lg font-black text-navy-700 dark:text-white mb-6 tracking-tighter uppercase transition-colors">Estilos de Tipografía</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Input
                        label="Tamaño Fuente Nombre (px)"
                        type="number"
                        error={errors.name_font_size?.message}
                        className="dark:bg-navy-900/50"
                        {...register('name_font_size', { valueAsNumber: true })}
                    />
                    <Input
                        label="Color Hex del Nombre"
                        type="color"
                        error={errors.name_font_color?.message}
                        className="h-12 p-1 bg-white dark:bg-navy-900 rounded-xl"
                        {...register('name_font_color')}
                    />
                    <Input
                        label="Tamaño Fuente Curso (px)"
                        type="number"
                        error={errors.course_font_size?.message}
                        className="dark:bg-navy-900/50"
                        {...register('course_font_size', { valueAsNumber: true })}
                    />
                    <Input
                        label="Tamaño Fuente Fecha (px)"
                        type="number"
                        error={errors.date_font_size?.message}
                        className="dark:bg-navy-900/50"
                        {...register('date_font_size', { valueAsNumber: true })}
                    />
                    <Input
                        label="Tamaño QR (px)"
                        type="number"
                        error={errors.qr_size?.message}
                        className="dark:bg-navy-900/50"
                        {...register('qr_size', { valueAsNumber: true })}
                    />
                    <div className="md:col-span-2">
                        <Input
                            label="Texto Introductorio"
                            placeholder="Ej. Por haber completado satisfactoriamente el curso..."
                            error={errors.default_text?.message}
                            className="dark:bg-navy-900/50"
                            {...register('default_text')}
                        />
                    </div>
                </div>
            </div>

            {/* Estado */}
            <div className="bg-blue-50/50 dark:bg-blue-900/10 p-6 rounded-[24px] border border-blue-100 dark:border-blue-900/30 transition-colors">
                <div className="flex items-center justify-between">
                    <div>
                        <h3 className="text-sm font-black text-blue-600 dark:text-blue-400 uppercase tracking-widest transition-colors">Visibilidad de Plantilla</h3>
                        <p className="text-xs text-blue-500/70 dark:text-blue-400/50 font-medium mt-1">Si está activa, podrá ser seleccionada para generar nuevos certificados.</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                        <input
                            type="checkbox"
                            className="sr-only peer"
                            {...register('is_active')}
                        />
                        <div className="w-14 h-7 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-navy-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600 shadow-sm transition-colors"></div>
                    </label>
                </div>
            </div>

            <div className="flex justify-end gap-3 pt-4">
                <Button 
                    type="submit" 
                    variant="primary" 
                    isLoading={isLoading}
                    className="px-8 py-6 rounded-[24px] font-black uppercase tracking-[0.2em] text-xs shadow-xl shadow-blue-500/20 active:scale-[0.98]"
                >
                    {initialData?.id ? 'Guardar Cambios' : 'Crear Plantilla Ahora'}
                </Button>
            </div>
        </form>
    );
};

CertificateTemplateForm.displayName = 'CertificateTemplateForm';
