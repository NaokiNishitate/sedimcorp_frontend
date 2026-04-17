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
            <Card variant="elevated">
                <div className="p-6">
                    <h2 className="text-xl font-bold text-gray-900 mb-4">Validar Certificado</h2>
                    <p className="text-gray-600 mb-6">
                        Ingrese el código del certificado o escanee el código QR para verificar su autenticidad.
                    </p>

                    <div className="flex gap-3">
                        <div className="flex-1">
                            <Input
                                placeholder="Código del certificado"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && handleValidate()}
                            />
                        </div>
                        <Button
                            variant="outline"
                            onClick={handleScanQR}
                            leftIcon={<QrCode className="w-4 h-4" />}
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
                        <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2 text-red-700">
                            <XCircle className="w-5 h-5" />
                            <span>{error}</span>
                        </div>
                    )}
                </div>
            </Card>

            {/* Resultado de validación */}
            {result && (
                <Card variant={result.valid ? 'elevated' : 'bordered'}>
                    <div className={`p-6 ${!result.valid && 'border-l-4 border-red-500'}`}>
                        {/* Encabezado del resultado */}
                        <div className="flex items-center gap-3 mb-6">
                            {result.valid ? (
                                <>
                                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                                        <CheckCircle className="w-6 h-6 text-green-600" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-green-700">Certificado Válido</h3>
                                        <p className="text-sm text-green-600">Este certificado es auténtico y ha sido verificado</p>
                                    </div>
                                </>
                            ) : (
                                <>
                                    <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                                        <XCircle className="w-6 h-6 text-red-600" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-red-700">Certificado Inválido</h3>
                                        <p className="text-sm text-red-600">{result.message}</p>
                                    </div>
                                </>
                            )}
                        </div>

                        {/* Datos del certificado (solo si es válido) */}
                        {result.valid && result.certificate_data && (
                            <div className="space-y-4 border-t pt-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="flex items-start gap-3">
                                        <User className="w-5 h-5 text-gray-400 mt-0.5" />
                                        <div>
                                            <p className="text-xs text-gray-500">Participante</p>
                                            <p className="font-medium text-gray-900">{result.certificate_data.participant_name}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <FileText className="w-5 h-5 text-gray-400 mt-0.5" />
                                        <div>
                                            <p className="text-xs text-gray-500">Documento</p>
                                            <p className="font-medium text-gray-900">{result.certificate_data.participant_document}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <BookOpen className="w-5 h-5 text-gray-400 mt-0.5" />
                                        <div>
                                            <p className="text-xs text-gray-500">Curso</p>
                                            <p className="font-medium text-gray-900">{result.certificate_data.course_name}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <Shield className="w-5 h-5 text-gray-400 mt-0.5" />
                                        <div>
                                            <p className="text-xs text-gray-500">Duración</p>
                                            <p className="font-medium text-gray-900">{result.certificate_data.course_duration}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <Calendar className="w-5 h-5 text-gray-400 mt-0.5" />
                                        <div>
                                            <p className="text-xs text-gray-500">Fecha de emisión</p>
                                            <p className="font-medium text-gray-900">{formatDate(result.certificate_data.issue_date)}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <Badge variant="success" dot>
                                            Estado: {result.certificate_data.status}
                                        </Badge>
                                    </div>
                                </div>

                                {/* Sello de validación */}
                                <div className="mt-4 pt-4 border-t border-dashed flex justify-between items-center">
                                    <div>
                                        <p className="text-xs text-gray-400">Validado en línea</p>
                                        <p className="text-xs text-gray-400">{result.timestamp && formatDate(result.timestamp)}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-xs text-gray-400">ID de validación</p>
                                        <p className="text-xs font-mono text-gray-500">{result.validation_id?.slice(0, 8)}...</p>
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
