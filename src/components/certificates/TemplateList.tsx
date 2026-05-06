'use client';

import React from 'react';
import Image from 'next/image';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { CertificateTemplate } from '@/types';
import { Eye, Copy, CheckCircle, FileText, Edit, Trash2 } from 'lucide-react';

interface TemplateListProps {
    templates: CertificateTemplate[];
    onSelect?: (template: CertificateTemplate) => void;
    onPreview?: (template: CertificateTemplate) => void;
    onEdit?: (template: CertificateTemplate) => void;
    onDuplicate?: (template: CertificateTemplate) => void;
    onDelete?: (template: CertificateTemplate) => void;
    selectedId?: string;
    isLoading?: boolean;
}

export const TemplateList: React.FC<TemplateListProps> = ({
    templates,
    onSelect,
    onPreview,
    onEdit,
    onDuplicate,
    onDelete,
    selectedId,
    isLoading = false,
}) => {
    if (isLoading) {
        return (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3].map((i) => (
                    <Card key={i} className="animate-pulse">
                        <div className="h-48 bg-gray-200 rounded-t-lg" />
                        <div className="p-4">
                            <div className="h-4 bg-gray-200 rounded w-3/4 mb-2" />
                            <div className="h-3 bg-gray-200 rounded w-1/2" />
                        </div>
                    </Card>
                ))}
            </div>
        );
    }

    if (!templates || !Array.isArray(templates) || templates.length === 0) {
        return (
            <div className="text-center py-12 bg-gray-50 rounded-lg">
                <FileText className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-500">No hay plantillas disponibles</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {templates.map((template) => (
                <Card
                    key={template.id}
                    variant={selectedId === template.id ? 'elevated' : 'default'}
                    className={`cursor-pointer transition-all duration-200 hover:shadow-lg ${selectedId === template.id ? 'ring-2 ring-primary-500' : ''
                        }`}
                    onClick={() => onSelect?.(template)}
                >
                    {/* Vista previa de la plantilla */}
                    <div className="relative h-40 bg-gradient-to-br from-gray-100 to-gray-200 rounded-t-lg overflow-hidden">
                        {template.background_image ? (
                            <div className="relative w-full h-full">
                                <Image
                                    src={template.background_image}
                                    alt={template.name}
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        ) : (
                            <div className="w-full h-full flex items-center justify-center">
                                <FileText className="w-12 h-12 text-gray-400" />
                            </div>
                        )}
                        {template.is_default && (
                            <Badge
                                variant="primary"
                                className="absolute top-2 right-2 z-10"
                                dot
                            >
                                Por defecto
                            </Badge>
                        )}
                    </div>

                    {/* Información */}
                    <div className="p-4">
                        <div className="flex justify-between items-start mb-2">
                            <div>
                                <h3 className="font-semibold text-gray-900">{template.name}</h3>
                                <p className="text-xs text-gray-500 font-mono">{template.code}</p>
                            </div>
                            <Badge variant={template.is_active ? 'success' : 'danger'} size="sm">
                                {template.is_active ? 'Activo' : 'Inactivo'}
                            </Badge>
                        </div>

                        <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                            {template.description || 'Sin descripción'}
                        </p>

                        <div className="flex gap-2">
                            <Button
                                size="sm"
                                variant="outline"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onPreview?.(template);
                                }}
                                leftIcon={<Eye className="w-3 h-3" />}
                            >
                                Vista previa
                            </Button>
                            {onDuplicate && (
                                <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        onDuplicate?.(template);
                                    }}
                                    leftIcon={<Copy className="w-3 h-3" />}
                                >
                                    Duplicar
                                </Button>
                            )}
                            {onEdit && (
                                <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        onEdit?.(template);
                                    }}
                                    leftIcon={<Edit className="w-3 h-3" />}
                                >
                                    Editar
                                </Button>
                            )}
                            {onDelete && (
                                <Button
                                    size="sm"
                                    variant="outline"
                                    className="text-red-600 hover:text-red-700 hover:bg-red-50"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        onDelete?.(template);
                                    }}
                                    leftIcon={<Trash2 className="w-3 h-3" />}
                                >
                                    Eliminar
                                </Button>
                            )}
                        </div>
                    </div>
                </Card>
            ))}
        </div>
    );
};

TemplateList.displayName = 'TemplateList';
