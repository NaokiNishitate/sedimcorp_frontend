'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { CertificateValidationResponse } from '@/types';
import { formatDate } from '@/utils/formatters';
import { QrCode, CheckCircle, XCircle, Shield, Calendar, User, BookOpen, FileText } from 'lucide-react';

interface CertificateValidationProps {
    onValidate: (hashOrCode: string) => Promise<CertificateValidationResponse>;
    isLoading?: boolean;
}

export const CertificateValidation: React.FC<CertificateValidationProps> = ({
    onValidate,
    isLoading = false,
}) => {
    const [inputValue, setInputValue] = useState('');
    const [result, setResult] = useState<CertificateValidationResponse | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handleValidate = async () => {
        if (!inputValue.trim()) {
            setError('Ingrese un código o escanee un QR');
            return;
        }

        setError(null);
        try {
            const response = await onValidate(inputValue.trim());
            setResult(response);
        } catch (err) {
            setError('Error al validar el certificado');
            setResult(null);
        }
    };

    const handleScanQR = () => {
        // Implementar escáner QR
        alert('Funcionalidad de escáner QR próximamente');
    };

    return (
        <div className="max-w-2xl mx-auto space-y-6">
            {/* Formulario de validación */}
            <Card variant="elevated" className="dark:bg-navy-900 border-none">
                <div className="p-6">
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 uppercase tracking-tighter">Validar Certificado</h2>
                    <p className="text-gray-600 dark:text-gray-400 mb-6 font-medium">
                        Ingrese el código del certificado o escanee el código QR para verificar su autenticidad.
                    </p>

                    <div className="flex gap-3">
                        <div className="flex-1">
                            <Input
                                placeholder="Código del certificado"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && handleValidate()}
                                className="dark:bg-navy-800 border-none"
                            />
                        </div>
                        <Button
                            variant="outline"
                            onClick={handleScanQR}
                            leftIcon={<QrCode className="w-4 h-4" />}
                            className="dark:border-navy-700 dark:text-white dark:hover:bg-navy-800"
                        >
                            Escanear QR
                        </Button>
                        <Button
                            variant="primary"
                            onClick={handleValidate}
                            isLoading={isLoading}
                        >
                            Validar
                        </Button>
                    </div>

                    {error && (
                        <div className="mt-4 p-4 bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 rounded-2xl flex items-center gap-3 text-red-700 dark:text-red-400 animate-shake">
                            <XCircle className="w-5 h-5 flex-shrink-0" />
                            <span className="font-bold text-sm">{error}</span>
                        </div>
                    )}
                </div>
            </Card>

            {/* Resultado de validación */}
            {result && (
                <Card variant={result.valid ? 'elevated' : 'bordered'} className={`overflow-hidden border-none ${result.valid ? 'dark:bg-navy-900' : 'dark:bg-navy-900'}`}>
                    <div className={`p-8 ${!result.valid && 'border-l-4 border-red-500 bg-red-50/50 dark:bg-red-500/5'}`}>
                        {/* Encabezado del resultado */}
                        <div className="flex items-center gap-4 mb-8">
                            {result.valid ? (
                                <>
                                    <div className="w-14 h-14 bg-green-100 dark:bg-green-500/10 rounded-2xl flex items-center justify-center shadow-lg shadow-green-500/10">
                                        <CheckCircle className="w-7 h-7 text-green-600 dark:text-green-400" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-black text-green-700 dark:text-green-400 uppercase tracking-tighter">Certificado Válido</h3>
                                        <p className="text-sm text-green-600 dark:text-green-500/80 font-bold">Este certificado es auténtico y ha sido verificado</p>
                                    </div>
                                </>
                            ) : (
                                <>
                                    <div className="w-14 h-14 bg-red-100 dark:bg-red-500/10 rounded-2xl flex items-center justify-center shadow-lg shadow-red-500/10">
                                        <XCircle className="w-7 h-7 text-red-600 dark:text-red-400" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-black text-red-700 dark:text-red-400 uppercase tracking-tighter">Certificado Inválido</h3>
                                        <p className="text-sm text-red-600 dark:text-red-500/80 font-bold">{result.message}</p>
                                    </div>
                                </>
                            )}
                        </div>

                        {/* Datos del certificado (solo si es válido) */}
                        {result.valid && result.certificate_data && (
                            <div className="space-y-6 pt-6 border-t border-gray-100 dark:border-navy-800">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="flex items-start gap-4">
                                        <div className="w-10 h-10 bg-gray-50 dark:bg-navy-800 rounded-xl flex items-center justify-center">
                                            <User className="w-5 h-5 text-gray-400 dark:text-navy-400" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-black text-gray-400 dark:text-navy-500 uppercase tracking-widest">Participante</p>
                                            <p className="font-bold text-navy-900 dark:text-white text-lg">{result.certificate_data.participant_name}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4">
                                        <div className="w-10 h-10 bg-gray-50 dark:bg-navy-800 rounded-xl flex items-center justify-center">
                                            <FileText className="w-5 h-5 text-gray-400 dark:text-navy-400" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-black text-gray-400 dark:text-navy-500 uppercase tracking-widest">Documento</p>
                                            <p className="font-mono font-bold text-navy-700 dark:text-navy-300">{result.certificate_data.participant_document}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4 md:col-span-2">
                                        <div className="w-10 h-10 bg-gray-50 dark:bg-navy-800 rounded-xl flex items-center justify-center">
                                            <BookOpen className="w-5 h-5 text-gray-400 dark:text-navy-400" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-black text-gray-400 dark:text-navy-500 uppercase tracking-widest">Curso</p>
                                            <p className="font-bold text-navy-900 dark:text-white text-lg">{result.certificate_data.course_name}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4">
                                        <div className="w-10 h-10 bg-gray-50 dark:bg-navy-800 rounded-xl flex items-center justify-center">
                                            <Shield className="w-5 h-5 text-gray-400 dark:text-navy-400" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-black text-gray-400 dark:text-navy-500 uppercase tracking-widest">Duración</p>
                                            <p className="font-bold text-navy-900 dark:text-white">{result.certificate_data.course_duration}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4">
                                        <div className="w-10 h-10 bg-gray-50 dark:bg-navy-800 rounded-xl flex items-center justify-center">
                                            <Calendar className="w-5 h-5 text-gray-400 dark:text-navy-400" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-black text-gray-400 dark:text-navy-500 uppercase tracking-widest">Emisión</p>
                                            <p className="font-bold text-navy-900 dark:text-white">{formatDate(result.certificate_data.issue_date)}</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="pt-4">
                                    <Badge variant="success" rounded className="px-4 py-2 text-[10px] font-black">
                                        ESTADO: {result.certificate_data.status}
                                    </Badge>
                                </div>

                                {/* Sello de validación */}
                                <div className="mt-8 pt-6 border-t border-dashed border-gray-200 dark:border-navy-800 flex flex-col sm:flex-row justify-between items-center gap-4">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-gray-50 dark:bg-navy-800 rounded-lg">
                                            <Shield className="w-4 h-4 text-primary-500" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-black text-gray-400 dark:text-navy-500 uppercase tracking-widest leading-none">Validación Digital</p>
                                            <p className="text-xs font-bold text-gray-500 dark:text-navy-400">{result.timestamp && formatDate(result.timestamp)}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-[10px] font-black text-gray-400 dark:text-navy-500 uppercase tracking-widest leading-none">ID DE SEGURIDAD</p>
                                        <p className="text-xs font-mono font-bold text-primary-600 dark:text-primary-400">{result.validation_id?.toUpperCase()}</p>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </Card>
            )}
        </div>
    );
};

CertificateValidation.displayName = 'CertificateValidation';
