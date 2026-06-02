'use client';

import React from 'react';
import Image from 'next/image';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { CertificateTemplate } from '@/types';
import { Eye, Copy, CheckCircle, FileText, Edit, Trash2 } from 'lucide-react';
import { cn } from '@/utils/helpers';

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
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[1, 2, 3].map((i) => (
                    <Card key={i} className="animate-pulse rounded-[32px] overflow-hidden border-gray-100 dark:border-navy-800">
                        <div className="h-48 bg-gray-100 dark:bg-navy-800" />
                        <div className="p-6 space-y-4">
                            <div className="h-4 bg-gray-100 dark:bg-navy-800 rounded-full w-3/4" />
                            <div className="h-3 bg-gray-100 dark:bg-navy-800 rounded-full w-1/2" />
                            <div className="flex gap-2 pt-2">
                                <div className="h-9 bg-gray-100 dark:bg-navy-800 rounded-xl flex-1" />
                                <div className="h-9 bg-gray-100 dark:bg-navy-800 rounded-xl flex-1" />
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
        );
    }

    if (!templates || !Array.isArray(templates) || templates.length === 0) {
        return (
            <div className="text-center py-20 bg-gray-50/50 dark:bg-navy-800/20 rounded-[40px] border-2 border-dashed border-gray-100 dark:border-navy-800 transition-colors">
                <div className="w-20 h-20 bg-white dark:bg-navy-800 rounded-[24px] flex items-center justify-center mx-auto mb-6 shadow-xl shadow-navy-900/5 transition-colors">
                    <FileText className="w-10 h-10 text-gray-300 dark:text-navy-600" />
                </div>
                <h4 className="text-xl font-black text-navy-700 dark:text-white tracking-tighter transition-colors">Sin Plantillas Disponibles</h4>
                <p className="text-gray-500 dark:text-gray-400 font-medium mt-2 max-w-xs mx-auto transition-colors">Comienza creando una nueva plantilla para tus certificados.</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {templates.map((template) => (
                <Card
                    key={template.id}
                    variant={selectedId === template.id ? 'elevated' : 'default'}
                    padding="none"
                    className={cn(
                        'flex flex-col h-full cursor-pointer transition-all duration-300 rounded-[32px] overflow-hidden border-gray-100 dark:border-navy-800 hover:translate-y-[-8px] hover:shadow-2xl group',
                        selectedId === template.id ? 'ring-4 ring-blue-600/20 border-blue-600 dark:border-blue-500' : 'bg-white dark:bg-navy-900'
                    )}
                    onClick={() => onSelect?.(template)}
                >
                    {/* Vista previa de la plantilla */}
                    <div className="relative h-52 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-navy-800 dark:to-navy-900 overflow-hidden border-b border-gray-100 dark:border-navy-800 transition-colors">
                        {template.background_image ? (
                            <div className="relative w-full h-full">
                                <Image
                                    src={template.background_image}
                                    alt={template.name}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-navy-900/10 group-hover:bg-transparent transition-colors duration-500"></div>
                            </div>
                        ) : (
                            <div className="w-full h-full flex items-center justify-center">
                                <div className="w-16 h-16 bg-white dark:bg-navy-800 rounded-2xl flex items-center justify-center shadow-lg transition-colors group-hover:scale-110 duration-500">
                                    <FileText className="w-8 h-8 text-blue-200 dark:text-navy-600" />
                                </div>
                            </div>
                        )}
                        
                        <div className="absolute top-4 left-4 flex flex-col gap-2 z-10">
                            {template.is_default && (
                                <Badge
                                    variant="primary"
                                    className="shadow-xl backdrop-blur-md bg-blue-600/90 dark:bg-blue-500/90 text-[9px]"
                                >
                                    Por defecto
                                </Badge>
                            )}
                            <Badge 
                                variant={template.is_active ? 'success' : 'danger'} 
                                className="shadow-xl backdrop-blur-md bg-white/90 dark:bg-navy-900/90 text-[9px]"
                            >
                                {template.is_active ? 'Activa' : 'Inactiva'}
                            </Badge>
                        </div>
                    </div>

                    {/* Información */}
                    <div className="p-6 flex flex-col flex-grow">
                        <div className="mb-4">
                            <h3 className="font-black text-navy-700 dark:text-white text-xl leading-tight truncate transition-colors" title={template.name}>
                                {template.name}
                            </h3>
                            <div className="flex items-center gap-2 mt-2">
                                <span className="text-[10px] font-black text-blue-600 dark:text-blue-400 uppercase tracking-widest bg-blue-50 dark:bg-blue-900/30 px-2 py-0.5 rounded-md transition-colors">
                                    {template.code}
                                </span>
                                <span className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest">
                                    {template.orientation} • {template.paper_size}
                                </span>
                            </div>
                        </div>

                        <p className="text-sm text-gray-500 dark:text-gray-400 mb-8 line-clamp-2 leading-relaxed font-medium transition-colors">
                            {template.description || 'Sin descripción adicional para esta plantilla de diseño.'}
                        </p>

                        <div className="grid grid-cols-2 gap-3 mt-auto">
                            <Button
                                size="sm"
                                variant="outline"
                                className="w-full justify-center text-[10px] h-10 bg-gray-50 dark:bg-navy-800/50 border-transparent hover:bg-white dark:hover:bg-navy-800 font-black uppercase tracking-widest rounded-xl transition-all"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onPreview?.(template);
                                }}
                                leftIcon={<Eye className="w-3.5 h-3.5" />}
                            >
                                Preview
                            </Button>
                            {onEdit && (
                                <Button
                                    size="sm"
                                    variant="outline"
                                    className="w-full justify-center text-[10px] h-10 bg-gray-50 dark:bg-navy-800/50 border-transparent hover:bg-white dark:hover:bg-navy-800 font-black uppercase tracking-widest rounded-xl transition-all"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        onEdit?.(template);
                                    }}
                                    leftIcon={<Edit className="w-3.5 h-3.5" />}
                                >
                                    Editar
                                </Button>
                            )}
                        </div>
                        
                        {(onDuplicate || onDelete) && (
                            <div className="grid grid-cols-2 gap-3 mt-3">
                                {onDuplicate && (
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        className="w-full justify-center text-[10px] h-10 border-gray-100 dark:border-navy-800 text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-navy-800 font-black uppercase tracking-widest rounded-xl transition-all"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            onDuplicate?.(template);
                                        }}
                                        leftIcon={<Copy className="w-3.5 h-3.5" />}
                                    >
                                        Clonar
                                    </Button>
                                )}
                                {onDelete && (
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        className="w-full justify-center text-[10px] h-10 border-red-50 dark:border-red-900/20 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 font-black uppercase tracking-widest rounded-xl transition-all"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            onDelete?.(template);
                                        }}
                                        leftIcon={<Trash2 className="w-3.5 h-3.5" />}
                                    >
                                        Borrar
                                    </Button>
                                )}
                            </div>
                        )}
                    </div>
                </Card>
            ))}
        </div>
    );
};

TemplateList.displayName = 'TemplateList';
