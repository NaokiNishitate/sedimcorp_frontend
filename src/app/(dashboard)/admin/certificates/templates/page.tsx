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
    const [isSaving, setIsSaving] = useState(false);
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
            setTemplates(Array.isArray(response) ? response : []);
        } catch (error) {
            console.error('Error fetching templates:', error);
            toast.error('Error al cargar plantillas. Verifique su conexión o autenticación.');
            setTemplates([]);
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
            setIsLoading(true);
            await certificatesAPI.duplicateTemplate(template.id);
            toast.success('Plantilla duplicada correctamente');
            fetchTemplates();
        } catch (error) {
            console.error('Error duplicating template:', error);
            toast.error('Error al duplicar la plantilla');
        } finally {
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
            } finally {
                setIsLoading(false);
            }
        }
    };

    const handleSubmit = async (data: any) => {
        setIsSaving(true);
        try {
            if (modalType === 'create') {
                await certificatesAPI.createTemplate(data);
                toast.success('Plantilla creada exitosamente');
            } else if (modalType === 'edit' && selectedTemplate) {
                await certificatesAPI.updateTemplate(selectedTemplate.id, data);
                toast.success('Plantilla actualizada exitosamente');
            }
            setModalOpen(false);
            fetchTemplates();
        } catch (error) {
            console.error('Error saving template:', error);
            toast.error('Error al guardar la plantilla. Revise los datos.');
        } finally {
            setIsSaving(false);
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
                        onEdit={handleEdit}
                        onDuplicate={handleDuplicate}
                        onDelete={handleDelete}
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
                    isLoading={isSaving}
                />
            </Modal>
        </div>
    );
}
