'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { BatchGenerator } from '@/components/certificates/BatchGenerator';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ArrowLeft } from 'lucide-react';
import { coursesAPI } from '@/services/api/courses.api';
import { certificatesAPI } from '@/services/api/certificates.api';
import { Course, CertificateTemplate } from '@/types';
import toast from 'react-hot-toast';

export default function BatchCertificatesPage() {
    const router = useRouter();
    const [courses, setCourses] = useState<Course[]>([]);
    const [templates, setTemplates] = useState<CertificateTemplate[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setIsLoading(true);
        try {
            const [coursesRes, templatesRes] = await Promise.all([
                coursesAPI.getCourses({ status: 'PUBLISHED' }),
                certificatesAPI.getTemplates(),
            ]);
            setCourses(coursesRes.results);
            setTemplates(templatesRes);
        } catch (error) {
            toast.error('Error al cargar datos');
        } finally {
            setIsLoading(false);
        }
    };

    const handleGenerate = async (courseId: string, templateId?: string, sendEmails?: boolean) => {
        try {
            const result = await certificatesAPI.generateBatchCertificates({
                course_id: courseId,
                template_id: templateId,
                send_emails: sendEmails,
            });
            
            toast.success(result.message || 'Certificados generados');
            
            // Mapear la respuesta de la API al formato que espera BatchGenerator
            return {
                total: result.results?.total || 0,
                generated: result.results?.generated || 0,
                errors: result.results?.errors || 0,
                generatedList: result.results?.generated_list || [],
                errorList: result.results?.error_list || [],
                message: result.message
            };
        } catch (error) {
            toast.error('Error al generar certificados');
            throw error;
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
                        <h1 className="text-4xl font-black text-navy-700 dark:text-white tracking-tighter transition-colors">Emisión Masiva</h1>
                        <p className="text-gray-500 dark:text-gray-400 font-medium mt-1 transition-colors">Genera múltiples certificados de forma simultánea.</p>
                    </div>
                </div>
            </div>

            <div className="relative">
                <div className="absolute inset-0 bg-blue-600/5 blur-3xl rounded-full -z-10"></div>
                <BatchGenerator
                    courses={courses}
                    templates={templates}
                    onGenerate={handleGenerate}
                    isGenerating={isLoading}
                />
            </div>
        </div>
    );
}
