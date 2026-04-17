'use client';

import React, { useRef } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Certificate } from '@/types';
import { formatDate } from '@/utils/formatters';
import { Download, Printer, Share2, CheckCircle } from 'lucide-react';
import QRCode from 'react-qr-code';

interface CertificatePreviewProps {
    certificate: Certificate;
    onDownload?: () => void;
    onPrint?: () => void;
    onShare?: () => void;
    isValidating?: boolean;
}

export const CertificatePreview: React.FC<CertificatePreviewProps> = ({
    certificate,
    onDownload,
    onPrint,
    onShare,
    isValidating = false,
}) => {
    const previewRef = useRef<HTMLDivElement>(null);

    return (
        <div className="space-y-6">
            {/* Acciones */}
            <div className="flex justify-end gap-3">
                <Button
                    variant="outline"
                    size="sm"
                    onClick={onPrint}
                    leftIcon={<Printer className="w-4 h-4" />}
                >
                    Imprimir
                </Button>
                <Button
                    variant="outline"
                    size="sm"
                    onClick={onShare}
                    leftIcon={<Share2 className="w-4 h-4" />}
                >
                    Compartir
                </Button>
                <Button
                    variant="primary"
                    size="sm"
                    onClick={onDownload}
                    leftIcon={<Download className="w-4 h-4" />}
                >
                    Descargar PDF
                </Button>
            </div>

            {/* Vista previa del certificado */}
            <Card variant="elevated" className="overflow-hidden">
                <div ref={previewRef} className="bg-white p-8">
                    {/* Encabezado */}
                    <div className="text-center mb-8">
                        <div className="w-24 h-24 mx-auto mb-4 bg-gradient-primary rounded-full flex items-center justify-center">
                            <span className="text-3xl font-bold text-white">S</span>
                        </div>
                        <h1 className="text-3xl font-bold text-gray-900">SEDIMCORP</h1>
                        <p className="text-gray-500">Servicios Diferenciales de Ingeniería</p>
                    </div>

                    {/* Contenido principal */}
                    <div className="text-center">
                        <p className="text-xl text-gray-600 mb-4">Otorga el presente certificado a:</p>
                        <h2 className="text-4xl font-bold text-primary-600 mb-6">
                            {certificate.participant_name}
                        </h2>
                        <p className="text-lg text-gray-700 mb-4">
                            Por haber completado satisfactoriamente el curso:
                        </p>
                        <h3 className="text-2xl font-bold text-gray-800 mb-4">
                            {certificate.course_name}
                        </h3>
                        <p className="text-gray-600 mb-2">
                            Con una duración de {certificate.course_duration}
                        </p>
                        <p className="text-gray-600 mb-8">
                            Emitido el {formatDate(certificate.issue_date)}
                        </p>
                    </div>

                    {/* Pie de página con QR */}
                    <div className="flex justify-between items-end mt-8 pt-8 border-t border-gray-200">
                        <div>
                            <p className="text-xs text-gray-400 mb-1">Código de validación:</p>
                            <p className="text-xs font-mono text-gray-500">{certificate.validation_hash?.slice(0, 16)}...</p>
                        </div>
                        <div className="text-center flex flex-col items-center">
                            <div className="bg-white p-1">
                                <QRCode
                                    value={certificate.validation_url}
                                    size={80}
                                    level="H"
                                    style={{ height: "auto", maxWidth: "100%", width: "100%" }}
                                />
                            </div>
                            <p className="text-[10px] text-gray-400 mt-1">Escanee para validar</p>
                        </div>
                    </div>
                </div>
            </Card>

            {/* Estado de validación */}
            {isValidating && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg p-6 text-center">
                        <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                        <p className="text-gray-600">Validando certificado...</p>
                    </div>
                </div>
            )}
        </div>
    );
};

CertificatePreview.displayName = 'CertificatePreview';
