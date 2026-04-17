'use client';

import React from 'react';
import { Card, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { CertificateValidationResponse } from '@/types';
import { formatDate } from '@/utils/formatters';
import { CheckCircle, XCircle, Shield, Calendar, User, BookOpen, FileText, Printer, Share2 } from 'lucide-react';

interface ValidationResultProps {
    result: CertificateValidationResponse | null;
    onPrint?: () => void;
    onShare?: () => void;
}

export const ValidationResult: React.FC<ValidationResultProps> = ({
    result,
    onPrint,
    onShare,
}) => {
    if (!result) return null;

    if (!result.valid) {
        return (
            <Card variant="bordered" className="border-red-200">
                <CardContent className="p-6 text-center">
                    <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <XCircle className="w-10 h-10 text-red-600" />
                    </div>
                    <h3 className="text-xl font-semibold text-red-700 mb-2">
                        Certificado Inválido
                    </h3>
                    <p className="text-gray-600">{result.message}</p>
                </CardContent>
            </Card>
        );
    }

    const data = result.certificate_data;
    if (!data) return null;

    return (
        <Card variant="elevated" className="border-l-4 border-l-green-500 animate-fade-in">
            <CardContent className="p-6">
                {/* Encabezado */}
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                            <CheckCircle className="w-6 h-6 text-green-600" />
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-green-700">Certificado Válido</h3>
                            <p className="text-sm text-green-600">Este certificado es auténtico</p>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        {onPrint && (
                            <Button size="sm" variant="outline" onClick={onPrint} leftIcon={<Printer className="w-4 h-4" />}>
                                Imprimir
                            </Button>
                        )}
                        {onShare && (
                            <Button size="sm" variant="outline" onClick={onShare} leftIcon={<Share2 className="w-4 h-4" />}>
                                Compartir
                            </Button>
                        )}
                    </div>
                </div>

                {/* Datos del certificado */}
                <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="flex items-start gap-3">
                            <User className="w-5 h-5 text-gray-400 mt-0.5" />
                            <div>
                                <p className="text-xs text-gray-500">Participante</p>
                                <p className="font-medium text-gray-900">{data.participant_name}</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <FileText className="w-5 h-5 text-gray-400 mt-0.5" />
                            <div>
                                <p className="text-xs text-gray-500">Documento</p>
                                <p className="font-medium text-gray-900">{data.participant_document}</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <BookOpen className="w-5 h-5 text-gray-400 mt-0.5" />
                            <div>
                                <p className="text-xs text-gray-500">Curso</p>
                                <p className="font-medium text-gray-900">{data.course_name}</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <Shield className="w-5 h-5 text-gray-400 mt-0.5" />
                            <div>
                                <p className="text-xs text-gray-500">Duración</p>
                                <p className="font-medium text-gray-900">{data.course_duration}</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <Calendar className="w-5 h-5 text-gray-400 mt-0.5" />
                            <div>
                                <p className="text-xs text-gray-500">Fecha de emisión</p>
                                <p className="font-medium text-gray-900">{formatDate(data.issue_date)}</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <Badge variant="success" dot>
                                Estado: {data.status}
                            </Badge>
                        </div>
                    </div>

                    {/* Sello de validación */}
                    <div className="mt-4 pt-4 border-t border-dashed border-gray-200 flex justify-between items-center">
                        <div>
                            <p className="text-xs text-gray-400">Validado en línea</p>
                            {result.timestamp && (
                                <p className="text-xs text-gray-400">{formatDate(result.timestamp)}</p>
                            )}
                        </div>
                        {result.validation_id && (
                            <div className="text-right">
                                <p className="text-xs text-gray-400">ID de validación</p>
                                <p className="text-xs font-mono text-gray-500">{result.validation_id.slice(0, 8)}...</p>
                            </div>
                        )}
                    </div>
                </div>
            </CardContent>
        </Card>
    );
};

ValidationResult.displayName = 'ValidationResult';
