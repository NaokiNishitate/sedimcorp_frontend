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
        <div className="space-y-8">
            <Card className="rounded-[32px] border-none shadow-xl shadow-gray-200/50 dark:shadow-none dark:bg-navy-900 overflow-hidden">
                <div className="p-8">
                    <div className="flex items-center gap-4 mb-8">
                        <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center">
                            <Users className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                        </div>
                        <div>
                            <h2 className="text-2xl font-black text-navy-700 dark:text-white tracking-tighter uppercase">Generación Masiva</h2>
                            <p className="text-gray-500 dark:text-gray-400 font-medium text-sm">Emisión automática para todos los participantes aprobados.</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                        <Select
                            label="Seleccionar Curso"
                            options={courseOptions}
                            value={selectedCourseId}
                            onChange={(e) => setSelectedCourseId(e.target.value)}
                            disabled={isGenerating}
                            className="dark:bg-navy-800/50"
                        />

                        <Select
                            label="Plantilla de Diseño (Opcional)"
                            options={templateOptions}
                            value={selectedTemplateId}
                            onChange={(e) => setSelectedTemplateId(e.target.value)}
                            disabled={isGenerating}
                            className="dark:bg-navy-800/50"
                        />
                    </div>

                    <div className="bg-blue-50/50 dark:bg-blue-900/10 p-6 rounded-[24px] border border-blue-100 dark:border-blue-900/30 mb-8 transition-colors">
                        <div className="flex items-center justify-between gap-4">
                            <div className="flex-1">
                                <h3 className="text-sm font-black text-blue-600 dark:text-blue-400 uppercase tracking-widest">Notificación Automática</h3>
                                <p className="text-xs text-blue-500/70 dark:text-blue-400/50 font-medium mt-1">
                                    Si se activa, cada participante recibirá su certificado por correo electrónico una vez generado.
                                </p>
                            </div>
                            <div className="flex items-center h-full pt-1">
                                <Checkbox
                                    id="sendEmails"
                                    checked={sendEmails}
                                    onChange={(e) => setSendEmails(e.target.checked)}
                                    disabled={isGenerating}
                                    className="w-6 h-6 rounded-lg border-blue-200 text-blue-600 focus:ring-blue-500"
                                />
                            </div>
                        </div>
                    </div>

                    {error && (
                        <Alert variant="error" className="mb-6 rounded-2xl border-red-100 bg-red-50/50 text-red-600">
                            <AlertCircle className="w-4 h-4" />
                            <span>{error}</span>
                        </Alert>
                    )}

                    <Button
                        variant="primary"
                        onClick={handleGenerate}
                        isLoading={isGenerating}
                        disabled={!selectedCourseId}
                        leftIcon={<FileText className="w-5 h-5" />}
                        className="w-full py-6 rounded-[24px] font-black uppercase tracking-[0.2em] text-xs shadow-xl shadow-blue-500/20 active:scale-[0.98]"
                    >
                        {isGenerating ? 'Procesando Certificados...' : 'Iniciar Generación Masiva'}
                    </Button>
                </div>
            </Card>

            {/* Resultados */}
            {result && (
                <Card className="rounded-[32px] border-none shadow-2xl dark:bg-navy-900 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="p-8">
                        <div className="flex items-center gap-3 mb-8">
                            <div className="w-10 h-10 bg-green-50 dark:bg-green-900/20 rounded-xl flex items-center justify-center">
                                <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
                            </div>
                            <h3 className="text-xl font-black text-navy-700 dark:text-white tracking-tighter uppercase">Resumen de Procesamiento</h3>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
                            <div className="p-6 bg-gray-50 dark:bg-navy-800 rounded-[24px] border border-gray-100 dark:border-navy-700 text-center transition-colors">
                                <div className="text-3xl font-black text-navy-700 dark:text-white mb-1 tracking-tighter">{result.total}</div>
                                <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Procesados</div>
                            </div>
                            <div className="p-6 bg-green-50/50 dark:bg-green-900/10 rounded-[24px] border border-green-100 dark:border-green-900/20 text-center transition-colors">
                                <div className="text-3xl font-black text-green-600 dark:text-green-400 mb-1 tracking-tighter">{result.generated}</div>
                                <div className="text-[10px] font-black text-green-600/60 uppercase tracking-widest">Exitosos</div>
                            </div>
                            <div className="p-6 bg-red-50/50 dark:bg-red-900/10 rounded-[24px] border border-red-100 dark:border-red-900/20 text-center transition-colors">
                                <div className="text-3xl font-black text-red-600 dark:text-red-400 mb-1 tracking-tighter">{result.errors}</div>
                                <div className="text-[10px] font-black text-red-600/60 uppercase tracking-widest">Errores</div>
                            </div>
                        </div>

                        <div className="space-y-6">
                            {result.generatedList.length > 0 && (
                                <div className="bg-white dark:bg-navy-950 rounded-[24px] border border-gray-100 dark:border-navy-800 overflow-hidden transition-colors">
                                    <div className="px-6 py-4 border-b border-gray-50 dark:border-navy-800 flex items-center gap-2">
                                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                        <h4 className="text-xs font-black text-navy-700 dark:text-white uppercase tracking-widest">Certificados Generados</h4>
                                    </div>
                                    <div className="p-4 max-h-60 overflow-y-auto custom-scrollbar">
                                        <div className="space-y-2">
                                            {result.generatedList.map((item, idx) => (
                                                <div key={idx} className="flex items-center justify-between p-3 bg-gray-50/50 dark:bg-navy-900/50 rounded-xl text-xs font-medium text-gray-600 dark:text-gray-400 border border-transparent hover:border-gray-100 dark:hover:border-navy-700 transition-all">
                                                    <span className="truncate">{item.enrollment}</span>
                                                    <span className="text-navy-700 dark:text-blue-400 font-bold ml-4 tracking-tighter uppercase">{item.certificate}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {result.errorList.length > 0 && (
                                <div className="bg-red-50/20 dark:bg-red-900/5 rounded-[24px] border border-red-100 dark:border-red-900/20 overflow-hidden transition-colors">
                                    <div className="px-6 py-4 border-b border-red-100/50 dark:border-red-900/20 flex items-center gap-2">
                                        <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                                        <h4 className="text-xs font-black text-red-600 dark:text-red-400 uppercase tracking-widest">Errores Detallados</h4>
                                    </div>
                                    <div className="p-4 max-h-60 overflow-y-auto custom-scrollbar">
                                        <div className="space-y-2">
                                            {result.errorList.map((item, idx) => (
                                                <div key={idx} className="p-3 bg-white/50 dark:bg-navy-900/50 rounded-xl text-xs font-medium text-red-500 border border-red-100/50 dark:border-red-900/20 transition-all">
                                                    <span className="font-bold mr-2 tracking-tighter uppercase">{item.enrollment}:</span>
                                                    {item.error}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </Card>
            )}
        </div>
    );
};

BatchGenerator.displayName = 'BatchGenerator';
