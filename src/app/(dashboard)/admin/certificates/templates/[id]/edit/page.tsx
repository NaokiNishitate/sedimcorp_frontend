'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { CertificateTemplateForm } from '@/components/forms/CertificateTemplateForm';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ArrowLeft } from 'lucide-react';
import { certificatesAPI } from '@/services/api/certificates.api';
import { CertificateTemplate } from '@/types';
import toast from 'react-hot-toast';

export default function EditTemplatePage() {
    const params = useParams();
    const router = useRouter();
    const [template, setTemplate] = useState<CertificateTemplate | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [isFetching, setIsFetching] = useState(true);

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
            setIsFetching(false);
        }
    };

    const handleSubmit = async (data: any) => {
        setIsLoading(true);
        try {
            await certificatesAPI.updateTemplate(params.id as string, data);
            toast.success('Plantilla actualizada');
            router.push(`/admin/certificates/templates/${params.id}`);
        } catch (error) {
            toast.error('Error al actualizar plantilla');
        } finally {
            setIsLoading(false);
        }
    };

    if (isFetching) {
        return (
            <div className="flex justify-center items-center py-12">
                <div className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" />
            </div>
        );
    }

    if (!template) {
        return (
            <div className="text-center py-12">
                <p className="text-gray-500">Plantilla no encontrada</p>
                <Button variant="outline" onClick={() => router.push('/admin/certificates/templates')} className="mt-4">
                    Volver
                </Button>
            </div>
        );
    }

    return (
        <div className="space-y-10 pb-20 max-w-5xl mx-auto">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
                <div className="flex items-center gap-4">
                    <Button
                        variant="ghost"
                        onClick={() => router.back()}
                        className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-navy-800 transition-colors"
                    >
                        <ArrowLeft className="w-5 h-5 text-gray-500" />
                    </Button>
                    <div>
                        <h1 className="text-4xl font-black text-navy-700 dark:text-white tracking-tighter transition-colors">Perfeccionar Diseño</h1>
                        <p className="text-gray-500 dark:text-gray-400 font-medium mt-1 transition-colors">Editando: <span className="text-blue-600 dark:text-blue-400 font-black">{template.name}</span></p>
                    </div>
                </div>
            </div>

            {/* Form Section */}
            <div className="relative">
                <div className="absolute inset-0 bg-blue-600/5 blur-3xl rounded-full -z-10"></div>
                <Card className="rounded-[40px] dark:bg-navy-900 border-gray-50 dark:border-navy-800 transition-all shadow-2xl overflow-hidden">
                    <CardHeader className="p-8 pb-4 border-b border-gray-50 dark:border-navy-800">
                        <CardTitle className="text-xl font-black text-navy-700 dark:text-white tracking-tighter uppercase transition-colors">Configuración Detallada de la Plantilla</CardTitle>
                    </CardHeader>
                    <CardContent className="p-8">
                        <CertificateTemplateForm
                            initialData={template}
                            onSubmit={handleSubmit}
                            isLoading={isLoading}
                        />
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
