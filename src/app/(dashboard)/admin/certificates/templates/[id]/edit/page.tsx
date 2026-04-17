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
        <div className="space-y-4">
            <Button
                variant="ghost"
                onClick={() => router.back()}
                leftIcon={<ArrowLeft className="w-4 h-4" />}
            >
                Volver
            </Button>

            <Card>
                <CardHeader>
                    <CardTitle>Editar Plantilla: {template.name}</CardTitle>
                </CardHeader>
                <CardContent>
                    <CertificateTemplateForm
                        initialData={template}
                        onSubmit={handleSubmit}
                        isLoading={isLoading}
                    />
                </CardContent>
            </Card>
        </div>
    );
}
