'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CertificateTemplateForm } from '@/components/forms/CertificateTemplateForm';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ArrowLeft, Wand2 } from 'lucide-react';
import { certificatesAPI } from '@/services/api/certificates.api';
import toast from 'react-hot-toast';

export default function CreateTemplatePage() {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (data: any) => {
        setIsLoading(true);
        try {
            await certificatesAPI.createTemplate(data);
            toast.success('¡Diseño creado con éxito!');
            router.push('/admin/certificates/templates');
        } catch (error: any) {
            console.error('Error saving template:', error);
            
            let errorMessage = 'Error al guardar la plantilla visual.';
            
            if (error.response?.data) {
                const data = error.response.data;
                if (typeof data === 'string') {
                    errorMessage = data;
                } else if (data.detail) {
                    errorMessage = data.detail;
                } else if (data.message) {
                    errorMessage = data.message;
                } else if (typeof data === 'object') {
                    // Manejar errores de validación de campos de Django Rest Framework
                    const values = Object.values(data);
                    if (values.length > 0) {
                        const firstError = values[0];
                        if (Array.isArray(firstError)) {
                            errorMessage = firstError[0];
                        } else if (typeof firstError === 'string') {
                            errorMessage = firstError;
                        }
                    } else if (error.response?.status) {
                        errorMessage = `Error del servidor (${error.response.status})`;
                    }
                }
            } else if (error.message) {
                errorMessage = error.message;
            }
            
            toast.error(errorMessage);
        } finally {
            setIsLoading(false);
        }
    };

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
                        <h1 className="text-4xl font-black text-navy-700 dark:text-white tracking-tighter transition-colors">Diseñar Nueva Plantilla</h1>
                        <p className="text-gray-500 dark:text-gray-400 font-medium mt-1 transition-colors">Crea un formato visual único para tus certificaciones.</p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Info Sidebar */}
                <div className="lg:col-span-1 space-y-6">
                    <Card className="rounded-[32px] dark:bg-navy-900 border-gray-50 dark:border-navy-800 transition-colors shadow-2xl">
                        <CardContent className="p-8">
                            <div className="w-16 h-16 bg-blue-50 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center mb-6 transition-colors">
                                <Wand2 className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                            </div>
                            <h3 className="text-xl font-black text-navy-700 dark:text-white tracking-tighter uppercase mb-4 transition-colors">Consejos de Diseño</h3>
                            <ul className="space-y-4">
                                {[
                                    'Usa imágenes de alta resolución (300dpi) para el fondo.',
                                    'Mantén márgenes suficientes para evitar cortes en impresión.',
                                    'El color del nombre debe contrastar con el fondo elegido.',
                                    'Prueba la plantilla con nombres largos para verificar el ajuste.'
                                ].map((tip, i) => (
                                    <li key={i} className="flex gap-3 text-sm text-gray-500 dark:text-gray-400 font-medium leading-relaxed">
                                        <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5 flex-shrink-0"></div>
                                        {tip}
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>
                    
                    <div className="bg-gradient-to-br from-blue-600 to-navy-900 dark:from-blue-700 dark:to-navy-950 rounded-[32px] p-8 text-white relative overflow-hidden group shadow-2xl transition-all">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-700"></div>
                        <h4 className="font-black text-lg leading-tight relative z-10">Vista Previa Real</h4>
                        <p className="text-blue-100 dark:text-blue-200 text-xs mt-3 leading-relaxed relative z-10 font-medium transition-colors">
                            Una vez guardada la configuración básica, podrás subir la imagen de fondo y previsualizar los elementos dinámicos.
                        </p>
                    </div>
                </div>

                {/* Main Form */}
                <div className="lg:col-span-2 relative">
                    <div className="absolute inset-0 bg-blue-600/5 blur-3xl rounded-full -z-10"></div>
                    <Card className="rounded-[40px] dark:bg-navy-900 border-gray-50 dark:border-navy-800 transition-all shadow-2xl overflow-hidden">
                        <CardHeader className="p-8 pb-4 border-b border-gray-50 dark:border-navy-800">
                            <CardTitle className="text-xl font-black text-navy-700 dark:text-white tracking-tighter uppercase transition-colors">Estructura Visual</CardTitle>
                        </CardHeader>
                        <CardContent className="p-8">
                            <CertificateTemplateForm
                                onSubmit={handleSubmit}
                                isLoading={isLoading}
                            />
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
