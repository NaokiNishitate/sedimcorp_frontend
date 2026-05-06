'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Select } from '@/components/ui/Select';
import { Checkbox } from '@/components/ui/Checkbox';
import { Alert } from '@/components/ui/Alert';
import { Course, Enrollment, CertificateTemplate } from '@/types';
import { Users, FileText, Send, CheckCircle, AlertCircle } from 'lucide-react';

interface BatchGeneratorProps {
    courses: Course[];
    templates: CertificateTemplate[];
    onGenerate: (courseId: string, templateId?: string, sendEmails?: boolean) => Promise<BatchResult>;
    isGenerating?: boolean;
}

interface BatchResult {
    total: number;
    generated: number;
    errors: number;
    message?: string;
    generatedList: Array<{ enrollment: string; certificate: string }>;
    errorList: Array<{ enrollment: string; error: string }>;
}

export const BatchGenerator: React.FC<BatchGeneratorProps> = ({
    courses,
    templates,
    onGenerate,
    isGenerating = false,
}) => {
    const [selectedCourseId, setSelectedCourseId] = useState('');
    const [selectedTemplateId, setSelectedTemplateId] = useState('');
    const [sendEmails, setSendEmails] = useState(false);
    const [result, setResult] = useState<BatchResult | null>(null);
    const [error, setError] = useState<string | null>(null);

    const courseOptions = [
        { value: '', label: 'Seleccione un curso' },
        ...(Array.isArray(courses) ? courses.map(c => ({ value: c.id, label: `${c.code} - ${c.title}` })) : []),
    ];

    const templateOptions = [
        { value: '', label: 'Usar plantilla por defecto' },
        ...(Array.isArray(templates) ? templates.map(t => ({ value: t.id, label: t.name })) : []),
    ];

    const handleGenerate = async () => {
        if (!selectedCourseId) {
            setError('Seleccione un curso');
            return;
        }

        setError(null);
        setResult(null);

        try {
            const res = await onGenerate(selectedCourseId, selectedTemplateId || undefined, sendEmails);
            setResult(res);
        } catch (err: any) {
            setError(err.message || 'Error al generar certificados');
        }
    };

    return (
        <div className="space-y-6">
            <Card variant="elevated">
                <div className="p-6">
                    <h2 className="text-xl font-bold text-gray-900 mb-4">Generación Masiva de Certificados</h2>
                    <p className="text-gray-600 mb-6">
                        Seleccione un curso y genere certificados para todos los participantes aprobados.
                    </p>

                    <div className="space-y-4">
                        <Select
                            label="Curso"
                            options={courseOptions}
                            value={selectedCourseId}
                            onChange={(e) => setSelectedCourseId(e.target.value)}
                            disabled={isGenerating}
                        />

                        <Select
                            label="Plantilla (opcional)"
                            options={templateOptions}
                            value={selectedTemplateId}
                            onChange={(e) => setSelectedTemplateId(e.target.value)}
                            disabled={isGenerating}
                        />

                        <div className="flex items-center gap-2">
                            <Checkbox
                                id="sendEmails"
                                checked={sendEmails}
                                onChange={(e) => setSendEmails(e.target.checked)}
                                disabled={isGenerating}
                            />
                            <label htmlFor="sendEmails" className="text-sm text-gray-700">
                                Enviar certificados por email a los participantes
                            </label>
                        </div>

                        {error && (
                            <Alert variant="error" className="mt-4">
                                <AlertCircle className="w-4 h-4" />
                                <span>{error}</span>
                            </Alert>
                        )}

                        <Button
                            variant="primary"
                            onClick={handleGenerate}
                            isLoading={isGenerating}
                            disabled={!selectedCourseId}
                            leftIcon={<FileText className="w-4 h-4" />}
                            fullWidth
                        >
                            {isGenerating ? 'Generando certificados...' : 'Generar Certificados'}
                        </Button>
                    </div>
                </div>
            </Card>

            {/* Resultados */}
            {result && (
                <Card variant="elevated">
                    <div className="p-6">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">Resultado de la Generación</h3>

                        <div className="grid grid-cols-3 gap-4 mb-6">
                            <div className="text-center p-4 bg-blue-50 rounded-lg">
                                <div className="text-2xl font-bold text-blue-600">{result.total}</div>
                                <div className="text-sm text-blue-700">Total procesados</div>
                            </div>
                            <div className="text-center p-4 bg-green-50 rounded-lg">
                                <div className="text-2xl font-bold text-green-600">{result.generated}</div>
                                <div className="text-sm text-green-700">Generados</div>
                            </div>
                            <div className="text-center p-4 bg-red-50 rounded-lg">
                                <div className="text-2xl font-bold text-red-600">{result.errors}</div>
                                <div className="text-sm text-red-700">Errores</div>
                            </div>
                        </div>

                        {result.generatedList.length > 0 && (
                            <div className="mb-4">
                                <h4 className="font-medium text-gray-900 mb-2 flex items-center gap-2">
                                    <CheckCircle className="w-4 h-4 text-green-600" />
                                    Certificados generados
                                </h4>
                                <div className="bg-gray-50 rounded-lg p-3 max-h-40 overflow-y-auto">
                                    {result.generatedList.map((item, idx) => (
                                        <div key={idx} className="text-sm text-gray-600 py-1">
                                            {item.enrollment} → {item.certificate}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {result.errorList.length > 0 && (
                            <div>
                                <h4 className="font-medium text-gray-900 mb-2 flex items-center gap-2">
                                    <AlertCircle className="w-4 h-4 text-red-600" />
                                    Errores
                                </h4>
                                <div className="bg-red-50 rounded-lg p-3 max-h-40 overflow-y-auto">
                                    {result.errorList.map((item, idx) => (
                                        <div key={idx} className="text-sm text-red-600 py-1">
                                            {item.enrollment}: {item.error}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </Card>
            )}
        </div>
    );
};

BatchGenerator.displayName = 'BatchGenerator';
