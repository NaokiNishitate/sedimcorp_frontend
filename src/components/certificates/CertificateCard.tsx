'use client';

import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Certificate } from '@/types';
import { formatDate, formatCurrency } from '@/utils/formatters';
import { Download, Eye, QrCode, CheckCircle, XCircle } from 'lucide-react';
import Link from 'next/link';

interface CertificateCardProps {
    certificate: Certificate;
    onDownload?: (id: string) => void;
    onValidate?: (id: string) => void;
    showActions?: boolean;
}

const statusConfig = {
    PENDING: { label: 'Pendiente', variant: 'warning' as const },
    GENERATED: { label: 'Generado', variant: 'info' as const },
    SENT: { label: 'Enviado', variant: 'primary' as const },
    DOWNLOADED: { label: 'Descargado', variant: 'success' as const },
    VALIDATED: { label: 'Validado', variant: 'success' as const },
    CANCELLED: { label: 'Anulado', variant: 'danger' as const },
};

export const CertificateCard: React.FC<CertificateCardProps> = ({
    certificate,
    onDownload,
    onValidate,
    showActions = true,
}) => {
    const status = statusConfig[certificate.status] || statusConfig.PENDING;

    return (
        <Card variant="elevated" className="hover:shadow-xl transition-all duration-300">
            <CardHeader>
                <div className="flex justify-between items-start">
                    <div>
                        <CardTitle className="text-lg">{certificate.certificate_code}</CardTitle>
                        <CardDescription>{certificate.course_name}</CardDescription>
                    </div>
                    <Badge variant={status.variant} dot>
                        {status.label}
                    </Badge>
                </div>
            </CardHeader>

            <CardContent>
                <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Participante:</span>
                        <span className="font-medium text-gray-900">{certificate.participant_name}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Documento:</span>
                        <span className="font-medium text-gray-900">{certificate.participant_document}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Duración:</span>
                        <span className="font-medium text-gray-900">{certificate.course_duration}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Emisión:</span>
                        <span className="font-medium text-gray-900">{formatDate(certificate.issue_date)}</span>
                    </div>
                    {certificate.downloaded_count > 0 && (
                        <div className="flex justify-between text-sm">
                            <span className="text-gray-500">Descargas:</span>
                            <span className="font-medium text-gray-900">{certificate.downloaded_count}</span>
                        </div>
                    )}
                </div>
            </CardContent>

            {showActions && (
                <CardFooter className="flex gap-2">
                    <Button
                        size="sm"
                        variant="outline"
                        onClick={() => onDownload?.(certificate.id)}
                        leftIcon={<Download className="w-4 h-4" />}
                        className="flex-1"
                    >
                        Descargar
                    </Button>
                    <Link href={`/certificates/${certificate.certificate_code}`} className="flex-1">
                        <Button size="sm" variant="outline" leftIcon={<Eye className="w-4 h-4" />} fullWidth>
                            Ver
                        </Button>
                    </Link>
                    <Button
                        size="sm"
                        variant="outline"
                        onClick={() => onValidate?.(certificate.id)}
                        leftIcon={<QrCode className="w-4 h-4" />}
                    >
                        Validar
                    </Button>
                </CardFooter>
            )}
        </Card>
    );
};

CertificateCard.displayName = 'CertificateCard';
