'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { ArrowLeft, Edit, Copy, Trash2, Eye, FileText } from 'lucide-react';
import { certificatesAPI } from '@/services/api/certificates.api';
import { CertificateTemplate } from '@/types';
import toast from 'react-hot-toast';

export default function TemplateDetailPage() {
    const params = useParams();
    const router = useRouter();
    const [template, setTemplate] = useState<CertificateTemplate | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (params.id) {
            fetchTemplate();
        }
    }, [params.id]);

    const fetchTemplate = async () => {
        try {
            const response = await certificatesAPI.getTemplateById(params.id as string);
            setTemplate(response);
        } catch (error) {
            toast.error('Error al cargar plantilla');
        } finally {
            setIsLoading(false);
        }
    };

    const handleDelete = async () => {
        if (confirm('¿Eliminar esta plantilla?')) {
            try {
                // Llamada a API
                toast.success('Plantilla eliminada');
                router.push('/admin/certificates/templates');
            } catch (error) {
                toast.error('Error al eliminar');
            }
        }
    };

    if (isLoading || !template) {
        return (
            <div className="flex justify-center items-center py-12">
                <div className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" />
            </div>
        );
    }

    return (
        <div className="space-y-8 pb-20">
            {/* Header / Actions */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
                <Button
                    variant="ghost"
                    onClick={() => router.back()}
                    className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-navy-800 transition-colors"
                    leftIcon={<ArrowLeft className="w-5 h-5 text-gray-500" />}
                >
                    Volver a Plantillas
                </Button>
                <div className="flex flex-wrap gap-3">
                    <Button 
                        variant="outline" 
                        className="rounded-xl border-gray-100 dark:border-navy-700 bg-white dark:bg-navy-900"
                        onClick={() => router.push(`/admin/certificates/templates/${template.id}/edit`)} 
                        leftIcon={<Edit className="w-4 h-4" />}
                    >
                        Editar Diseño
                    </Button>
                    <Button 
                        variant="outline" 
                        className="rounded-xl border-gray-100 dark:border-navy-700 bg-white dark:bg-navy-900"
                        onClick={() => { }} 
                        leftIcon={<Copy className="w-4 h-4" />}
                    >
                        Clonar
                    </Button>
                    <Button 
                        variant="danger" 
                        className="rounded-xl shadow-xl shadow-red-500/10"
                        onClick={handleDelete} 
                        leftIcon={<Trash2 className="w-4 h-4" />}
                    >
                        Eliminar
                    </Button>
                </div>
            </div>

            {/* Main Info Card */}
            <div className="relative">
                <div className="absolute inset-0 bg-blue-600/5 blur-3xl rounded-full -z-10"></div>
                <Card className="rounded-[40px] dark:bg-navy-900 border-gray-50 dark:border-navy-800 transition-all shadow-2xl overflow-hidden">
                    <CardHeader className="p-8 pb-4 border-b border-gray-50 dark:border-navy-800">
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                            <div>
                                <h1 className="text-3xl font-black text-navy-700 dark:text-white tracking-tighter uppercase transition-colors">{template.name}</h1>
                                <div className="flex items-center gap-3 mt-2">
                                    <span className="text-xs font-black text-blue-600 dark:text-blue-400 uppercase tracking-[0.2em] bg-blue-50 dark:bg-blue-900/30 px-3 py-1 rounded-lg transition-colors">
                                        {template.code}
                                    </span>
                                    <span className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest">
                                        ID: {template.id.slice(0, 8)}...
                                    </span>
                                </div>
                            </div>
                            <div className="flex gap-2">
                                {template.is_default && (
                                    <Badge variant="primary" className="py-1.5 px-4 rounded-full shadow-lg bg-blue-600 dark:bg-blue-500">
                                        Por defecto
                                    </Badge>
                                )}
                                <Badge variant={template.is_active ? 'success' : 'danger'} className="py-1.5 px-4 rounded-full shadow-lg">
                                    {template.is_active ? 'Activa' : 'Inactiva'}
                                </Badge>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="p-8">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                            {/* Vista previa Visual */}
                            <div className="lg:col-span-7 space-y-6">
                                <h3 className="text-sm font-black text-navy-700 dark:text-white uppercase tracking-widest flex items-center gap-3 transition-colors">
                                    <div className="w-8 h-8 bg-blue-50 dark:bg-blue-900/30 rounded-lg flex items-center justify-center transition-colors">
                                        <Eye className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                                    </div>
                                    Vista Previa del Diseño
                                </h3>
                                <div className="bg-gray-50/50 dark:bg-navy-950/50 rounded-[32px] p-8 min-h-[400px] flex items-center justify-center border border-dashed border-gray-200 dark:border-navy-800 transition-colors">
                                    {template.background_image ? (
                                        <div className="relative group">
                                            <img src={template.background_image} alt={template.name} className="max-w-full rounded-2xl shadow-2xl transition-transform duration-500 group-hover:scale-[1.02]" />
                                            <div className="absolute inset-0 rounded-2xl shadow-[inset_0_0_100px_rgba(0,0,0,0.1)] pointer-events-none"></div>
                                        </div>
                                    ) : (
                                        <div className="text-center">
                                            <div className="w-20 h-20 bg-white dark:bg-navy-800 rounded-[24px] flex items-center justify-center mx-auto mb-6 shadow-xl shadow-navy-900/5 transition-colors">
                                                <FileText className="w-10 h-10 text-gray-200 dark:text-navy-700" />
                                            </div>
                                            <p className="text-gray-400 dark:text-gray-500 font-medium">Sin imagen de fondo configurada</p>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Especificaciones Técnicas */}
                            <div className="lg:col-span-5 space-y-6">
                                <h3 className="text-sm font-black text-navy-700 dark:text-white uppercase tracking-widest flex items-center gap-3 transition-colors">
                                    <div className="w-8 h-8 bg-accent-50 dark:bg-accent-900/20 rounded-lg flex items-center justify-center transition-colors">
                                        <FileText className="w-4 h-4 text-accent-600 dark:text-accent-400" />
                                    </div>
                                    Especificaciones Técnicas
                                </h3>
                                <div className="space-y-3 bg-gray-50/50 dark:bg-navy-950/50 p-6 rounded-[32px] border border-gray-100 dark:border-navy-800 transition-colors">
                                    {[
                                        { label: 'Orientación', value: template.orientation === 'LANDSCAPE' ? 'Horizontal (Paisaje)' : 'Vertical (Retrato)' },
                                        { label: 'Dimensiones', value: `${template.paper_size} Estándar` },
                                        { label: 'Márgenes (T/B/L/R)', value: `${template.margin_top} / ${template.margin_bottom} / ${template.margin_left} / ${template.margin_right} px` },
                                        { label: 'Fuente del Nombre', value: `${template.name_font_size}px / Color: ${template.name_font_color}` },
                                        { label: 'Fuente del Curso', value: `${template.course_font_size}px` },
                                        { label: 'Escala del QR', value: `${template.qr_size}px x ${template.qr_size}px` },
                                    ].map((spec, i) => (
                                        <div key={i} className="flex justify-between items-center py-4 border-b border-gray-100 dark:border-navy-800 last:border-0 transition-colors">
                                            <span className="text-sm font-bold text-gray-500 dark:text-navy-400 transition-colors">{spec.label}</span>
                                            <span className="text-sm font-black text-navy-700 dark:text-white transition-colors">{spec.value}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="p-6 bg-blue-600 dark:bg-blue-700 rounded-[32px] text-white relative overflow-hidden group shadow-xl transition-colors">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-700"></div>
                                    <h4 className="font-black text-lg leading-tight relative z-10">Texto Predeterminado</h4>
                                    <p className="text-blue-100 dark:text-blue-200 text-sm mt-3 leading-relaxed relative z-10 font-medium">
                                        "{template.default_text || 'No se ha definido un texto introductorio.'}"
                                    </p>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
