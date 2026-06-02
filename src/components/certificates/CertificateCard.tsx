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
        <Card className="rounded-[32px] border-none shadow-xl hover:shadow-2xl transition-all duration-300 group overflow-hidden bg-white dark:bg-navy-900 flex flex-col h-full">
            <CardHeader className="p-8 pb-4">
                <div className="flex justify-between items-start gap-4">
                    <div className="space-y-1.5 flex-1">
                        <div className="flex items-center gap-2 mb-1">
                            <div className="w-1.5 h-1.5 rounded-full bg-primary-500 animate-pulse"></div>
                            <CardDescription className="text-[10px] font-black text-primary-600 dark:text-primary-400 uppercase tracking-[0.2em] leading-none">{certificate.course_name}</CardDescription>
                        </div>
                        <CardTitle className="text-xl font-black text-navy-700 dark:text-white tracking-tighter uppercase leading-tight line-clamp-2">{certificate.certificate_code}</CardTitle>
                    </div>
                    <Badge variant={status.variant} rounded className="font-black text-[9px] px-3 py-1.5 shadow-sm uppercase tracking-wider">
                        {status.label}
                    </Badge>
                </div>
            </CardHeader>

            <CardContent className="p-8 pt-2 flex-1">
                <div className="space-y-4 pt-6 border-t border-gray-50 dark:border-navy-800">
                    <div className="flex justify-between items-end">
                        <div className="space-y-0.5">
                            <span className="text-[9px] font-black text-gray-400 dark:text-navy-500 uppercase tracking-[0.15em] leading-none">Participante</span>
                            <p className="font-bold text-navy-800 dark:text-gray-200 leading-tight">{certificate.participant_name}</p>
                        </div>
                        <div className="text-right space-y-0.5">
                            <span className="text-[9px] font-black text-gray-400 dark:text-navy-500 uppercase tracking-[0.15em] leading-none">Documento</span>
                            <p className="font-mono text-xs font-bold text-navy-600 dark:text-navy-400">{certificate.participant_document}</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-gray-50/50 dark:bg-navy-800/30 p-3 rounded-2xl border border-gray-100/50 dark:border-navy-700/30">
                            <span className="text-[8px] font-black text-gray-400 dark:text-navy-500 uppercase tracking-widest block mb-1">Duración</span>
                            <span className="font-black text-xs text-navy-700 dark:text-gray-300">{certificate.course_duration}</span>
                        </div>
                        <div className="bg-gray-50/50 dark:bg-navy-800/30 p-3 rounded-2xl border border-gray-100/50 dark:border-navy-700/30">
                            <span className="text-[8px] font-black text-gray-400 dark:text-navy-500 uppercase tracking-widest block mb-1">Emisión</span>
                            <span className="font-black text-xs text-navy-700 dark:text-gray-300">{formatDate(certificate.issue_date)}</span>
                        </div>
                    </div>

                    {certificate.downloaded_count > 0 && (
                        <div className="flex items-center gap-2 px-3 py-2 bg-primary-50/30 dark:bg-primary-500/5 rounded-xl border border-primary-100/30 dark:border-primary-500/10">
                            <Download className="w-3 h-3 text-primary-500" />
                            <span className="text-[9px] font-black text-primary-600 dark:text-primary-400 uppercase tracking-widest">Descargas:</span>
                            <span className="text-xs font-black text-primary-500">{certificate.downloaded_count}</span>
                        </div>
                    )}
                </div>
            </CardContent>

            {showActions && (
                <CardFooter className="p-8 bg-gray-50/80 dark:bg-navy-800/80 flex gap-3 border-none backdrop-blur-sm">
                    <Button
                        variant="primary"
                        onClick={() => onDownload?.(certificate.id)}
                        className="flex-1 rounded-2xl py-6 font-black uppercase tracking-tighter shadow-lg shadow-primary-500/20 active:scale-95 transition-transform"
                        leftIcon={<Download className="w-4 h-4" />}
                    >
                        Bajar
                    </Button>
                    <Link href={`/certificates/${certificate.certificate_code}`} className="flex-1">
                        <Button
                            variant="outline"
                            className="w-full h-full rounded-2xl py-6 font-black uppercase tracking-tighter border-2 border-gray-200 dark:border-navy-700 dark:text-white dark:hover:bg-navy-700 active:scale-95 transition-transform"
                            leftIcon={<Eye className="w-4 h-4" />}
                        >
                            Ver
                        </Button>
                    </Link>
                    <Button
                        variant="ghost"
                        onClick={() => onValidate?.(certificate.id)}
                        className="rounded-2xl p-4 bg-white dark:bg-navy-700 text-navy-400 hover:text-primary-500 dark:hover:text-primary-400 shadow-sm border border-gray-100 dark:border-navy-600 active:scale-95 transition-all"
                        title="Validar QR"
                    >
                        <QrCode className="w-6 h-6" />
                    </Button>
                </CardFooter>
            )}
        </Card>
    );
};

CertificateCard.displayName = 'CertificateCard';
