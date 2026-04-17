'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { TemplateList } from '@/components/certificates/TemplateList';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Plus, Edit, Copy, Trash2 } from 'lucide-react';
import { certificatesAPI } from '@/services/api/certificates.api';
import { CertificateTemplate } from '@/types';
import { Modal } from '@/components/ui/Modal';
import { CertificateTemplateForm } from '@/components/forms/CertificateTemplateForm';
import toast from 'react-hot-toast';

export default function CertificateTemplatesPage() {
    const router = useRouter();
    const [templates, setTemplates] = useState<CertificateTemplate[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [modalOpen, setModalOpen] = useState(false);
    const [selectedTemplate, setSelectedTemplate] = useState<CertificateTemplate | null>(null);
    const [modalType, setModalType] = useState<'create' | 'edit' | 'duplicate'>('create');

    useEffect(() => {
        fetchTemplates();
    }, []);

    const fetchTemplates = async () => {
        setIsLoading(true);
        try {
            const response = await certificatesAPI.getTemplates();
            setTemplates(response);
        } catch (error) {
            toast.error('Error al cargar plantillas');
        } finally {
            setIsLoading(false);
        }
    };

    const handleCreate = () => {
        setSelectedTemplate(null);
        setModalType('create');
        setModalOpen(true);
    };

    const handleEdit = (template: CertificateTemplate) => {
        setSelectedTemplate(template);
        setModalType('edit');
        setModalOpen(true);
    };

    const handleDuplicate = async (template: CertificateTemplate) => {
        try {
            // Llamada a API para duplicar plantilla
            toast.success('Plantilla duplicada');
            fetchTemplates();
        } catch (error) {
            toast.error('Error al duplicar');
        }
    };

    const handleDelete = async (template: CertificateTemplate) => {
        if (confirm('¿Eliminar esta plantilla?')) {
            try {
                // Llamada a API para eliminar
                toast.success('Plantilla eliminada');
                fetchTemplates();
            } catch (error) {
                toast.error('Error al eliminar');
            }
        }
    };

    const handleSubmit = async (data: any) => {
        try {
            if (modalType === 'create') {
                // Llamada a API para crear
                toast.success('Plantilla creada');
            } else if (modalType === 'edit' && selectedTemplate) {
                // Llamada a API para actualizar
                toast.success('Plantilla actualizada');
            }
            setModalOpen(false);
            fetchTemplates();
        } catch (error) {
            toast.error('Error al guardar plantilla');
        }
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h1 className="text-2xl font-bold text-gray-900">Plantillas de Certificados</h1>
                <Button variant="primary" onClick={handleCreate} leftIcon={<Plus className="w-4 h-4" />}>
                    Nueva Plantilla
                </Button>
            </div>

            {/* Lista de plantillas */}
            <Card>
                <CardHeader>
                    <CardTitle>Todas las plantillas</CardTitle>
                </CardHeader>
                <CardContent>
                    <TemplateList
                        templates={templates}
                        isLoading={isLoading}
                        onPreview={(template) => router.push(`/admin/certificates/templates/${template.id}`)}
                        onDuplicate={handleDuplicate}
                    />
                </CardContent>
            </Card>

            {/* Modal de formulario */}
            <Modal
                isOpen={modalOpen}
                onClose={() => setModalOpen(false)}
                title={
                    modalType === 'create' ? 'Crear Plantilla' :
                        modalType === 'edit' ? 'Editar Plantilla' : 'Duplicar Plantilla'
                }
                size="lg"
            >
                <CertificateTemplateForm
                    initialData={selectedTemplate || undefined}
                    onSubmit={handleSubmit}
                    isLoading={false}
                />
            </Modal>
        </div>
    );
}
