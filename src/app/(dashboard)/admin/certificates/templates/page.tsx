'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { TemplateList } from '@/components/certificates/TemplateList';
import { Button } from '@/components/ui/Button';
import { Plus } from 'lucide-react';
import { certificatesAPI } from '@/services/api/certificates.api';
import { CertificateTemplate } from '@/types';
import toast from 'react-hot-toast';

export default function CertificateTemplatesPage() {
    const router = useRouter();
    const [templates, setTemplates] = useState<CertificateTemplate[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetchTemplates();
    }, []);

    const fetchTemplates = async () => {
        setIsLoading(true);
        try {
            const response = await certificatesAPI.getTemplates();
            setTemplates(Array.isArray(response) ? response : []);
        } catch (error) {
            console.error('Error fetching templates:', error);
            toast.error('Error al cargar plantillas.');
            setTemplates([]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleCreate = () => {
        router.push('/admin/certificates/templates/create');
    };

    const handleEdit = (template: CertificateTemplate) => {
        router.push(`/admin/certificates/templates/${template.id}/edit`);
    };

    const handleDuplicate = async (template: CertificateTemplate) => {
        try {
            setIsLoading(true);
            await certificatesAPI.duplicateTemplate(template.id);
            toast.success('Plantilla duplicada correctamente');
            fetchTemplates();
        } catch (error) {
            console.error('Error duplicating template:', error);
            toast.error('Error al duplicar la plantilla');
            setIsLoading(false);
        }
    };

    const handleDelete = async (template: CertificateTemplate) => {
        if (confirm(`¿Está seguro que desea eliminar la plantilla "${template.name}"?`)) {
            try {
                setIsLoading(true);
                await certificatesAPI.deleteTemplate(template.id);
                toast.success('Plantilla eliminada correctamente');
                fetchTemplates();
            } catch (error) {
                console.error('Error deleting template:', error);
                toast.error('Error al eliminar la plantilla');
                setIsLoading(false);
            }
        }
    };

    return (
        <div className="space-y-10 pb-20">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                <div className="space-y-1">
                    <div className="flex items-center gap-2 mb-2">
                        <div className="w-8 h-1 bg-primary-500 rounded-full"></div>
                        <span className="text-[10px] font-black text-primary-600 dark:text-primary-400 uppercase tracking-[0.3em]">Branding Académico</span>
                    </div>
                    <h1 className="text-5xl font-black text-navy-700 dark:text-white tracking-tighter uppercase leading-none">Plantillas</h1>
                    <p className="text-gray-500 dark:text-navy-500 font-bold max-w-lg">Gestiona y personaliza los formatos visuales de tus certificaciones oficiales.</p>
                </div>
                <Button 
                    variant="primary" 
                    size="lg"
                    onClick={handleCreate}
                    className="rounded-2xl px-10 py-7 font-black uppercase tracking-widest text-xs shadow-xl shadow-primary-500/20 active:scale-95"
                    leftIcon={<Plus className="w-5 h-5" />}
                >
                    Nueva Plantilla
                </Button>
            </div>

            {/* Lista de plantillas */}
            <div className="relative">
                <div className="absolute inset-0 bg-blue-600/5 blur-3xl rounded-full -z-10"></div>
                <TemplateList
                    templates={templates}
                    isLoading={isLoading}
                    onPreview={(template) => router.push(`/admin/certificates/templates/${template.id}`)}
                    onEdit={handleEdit}
                    onDuplicate={handleDuplicate}
                    onDelete={handleDelete}
                />
            </div>
        </div>
    );
}
