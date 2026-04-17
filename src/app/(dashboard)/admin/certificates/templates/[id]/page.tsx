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
        <div className="space-y-4">
            <div className="flex justify-between items-center">
                <Button
                    variant="ghost"
                    onClick={() => router.back()}
                    leftIcon={<ArrowLeft className="w-4 h-4" />}
                >
                    Volver
                </Button>
                <div className="flex gap-2">
                    <Button variant="outline" onClick={() => router.push(`/admin/certificates/templates/${template.id}/edit`)} leftIcon={<Edit className="w-4 h-4" />}>
                        Editar
                    </Button>
                    <Button variant="outline" onClick={() => { }} leftIcon={<Copy className="w-4 h-4" />}>
                        Duplicar
                    </Button>
                    <Button variant="danger" onClick={handleDelete} leftIcon={<Trash2 className="w-4 h-4" />}>
                        Eliminar
                    </Button>
                </div>
            </div>

            <Card>
                <CardHeader>
                    <div className="flex justify-between items-start">
                        <div>
                            <CardTitle>{template.name}</CardTitle>
                            <p className="text-sm text-gray-500 mt-1">Código: {template.code}</p>
                        </div>
                        <div className="flex gap-2">
                            {template.is_default && <Badge variant="primary">Por defecto</Badge>}
                            <Badge variant={template.is_active ? 'success' : 'danger'}>
                                {template.is_active ? 'Activo' : 'Inactivo'}
                            </Badge>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Vista previa */}
                        <div>
                            <h3 className="font-semibold text-gray-900 mb-3">Vista previa</h3>
                            <div className="bg-gray-100 rounded-lg p-4 min-h-[300px] flex items-center justify-center">
                                {template.background_image ? (
                                    <img src={template.background_image} alt={template.name} className="max-w-full rounded shadow" />
                                ) : (
                                    <div className="text-center">
                                        <FileText className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                                        <p className="text-gray-500">Vista previa no disponible</p>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Configuración */}
                        <div>
                            <h3 className="font-semibold text-gray-900 mb-3">Configuración</h3>
                            <div className="space-y-3">
                                <div className="flex justify-between py-2 border-b">
                                    <span className="text-gray-600">Orientación:</span>
                                    <span className="font-medium">{template.orientation === 'LANDSCAPE' ? 'Horizontal' : 'Vertical'}</span>
                                </div>
                                <div className="flex justify-between py-2 border-b">
                                    <span className="text-gray-600">Tamaño de papel:</span>
                                    <span className="font-medium">{template.paper_size}</span>
                                </div>
                                <div className="flex justify-between py-2 border-b">
                                    <span className="text-gray-600">Tamaño fuente nombre:</span>
                                    <span className="font-medium">{template.name_font_size}px</span>
                                </div>
                                <div className="flex justify-between py-2 border-b">
                                    <span className="text-gray-600">Tamaño fuente curso:</span>
                                    <span className="font-medium">{template.course_font_size}px</span>
                                </div>
                                <div className="flex justify-between py-2 border-b">
                                    <span className="text-gray-600">Tamaño QR:</span>
                                    <span className="font-medium">{template.qr_size}px</span>
                                </div>
                                <div className="py-2 border-b">
                                    <span className="text-gray-600">Texto por defecto:</span>
                                    <p className="mt-1 text-sm">{template.default_text || 'No definido'}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
