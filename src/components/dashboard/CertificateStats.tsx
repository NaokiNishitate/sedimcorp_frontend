'use client';

import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Certificate } from '@/types';
import { formatCurrency } from '@/utils/formatters';
import { Award, Download, TrendingUp, Eye, FileCheck, QrCode } from 'lucide-react';
import Link from 'next/link';

interface CertificateStatsProps {
    certificates: Certificate[];
    isLoading?: boolean;
}

export const CertificateStats: React.FC<CertificateStatsProps> = ({
    certificates,
    isLoading = false,
}) => {
    const totalCertificates = certificates.length;
    const downloadedCount = certificates.filter(c => c.downloaded_count > 0).length;
    const validatedCount = certificates.filter(c => c.status === 'VALIDATED').length;
    const totalDownloads = certificates.reduce((sum, c) => sum + c.downloaded_count, 0);

    const stats = [
        {
            label: 'Certificados obtenidos',
            value: totalCertificates,
            icon: Award,
            color: 'text-primary-600',
            bgColor: 'bg-primary-100',
        },
        {
            label: 'Certificados descargados',
            value: downloadedCount,
            icon: Download,
            color: 'text-green-600',
            bgColor: 'bg-green-100',
        },
        {
            label: 'Certificados validados',
            value: validatedCount,
            icon: QrCode,
            color: 'text-blue-600',
            bgColor: 'bg-blue-100',
        },
        {
            label: 'Total descargas',
            value: totalDownloads,
            icon: TrendingUp,
            color: 'text-yellow-600',
            bgColor: 'bg-yellow-100',
        },
    ];

    if (isLoading) {
        return (
            <Card>
                <CardHeader>
                    <CardTitle>Mis Certificados</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-2 gap-4">
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="animate-pulse">
                                <div className="h-20 bg-gray-200 rounded" />
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card>
            <CardHeader>
                <div className="flex justify-between items-center">
                    <CardTitle>Mis Certificados</CardTitle>
                    <Link href="/dashboard/certificates">
                        <Button variant="ghost" size="sm">
                            Ver todos
                        </Button>
                    </Link>
                </div>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-2 gap-4 mb-6">
                    {stats.map((stat, index) => {
                        const Icon = stat.icon;
                        return (
                            <div
                                key={index}
                                className="bg-gray-50 rounded-lg p-4 text-center hover:shadow-md transition-shadow"
                            >
                                <div className={`w-10 h-10 ${stat.bgColor} rounded-full flex items-center justify-center mx-auto mb-2`}>
                                    <Icon className={`w-5 h-5 ${stat.color}`} />
                                </div>
                                <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                                <div className="text-xs text-gray-500">{stat.label}</div>
                            </div>
                        );
                    })}
                </div>

                {certificates.length > 0 && (
                    <div className="space-y-2">
                        <p className="text-sm text-gray-600 font-medium">Últimos certificados:</p>
                        {certificates.slice(0, 3).map((cert) => (
                            <div
                                key={cert.id}
                                className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg"
                            >
                                <div>
                                    <p className="text-sm font-medium text-gray-900">{cert.course_name}</p>
                                    <p className="text-xs text-gray-500">{cert.certificate_code}</p>
                                </div>
                                <Badge variant={cert.status === 'VALIDATED' ? 'success' : 'info'} size="sm">
                                    {cert.status === 'VALIDATED' ? 'Validado' : 'Activo'}
                                </Badge>
                            </div>
                        ))}
                    </div>
                )}

                {totalCertificates === 0 && (
                    <div className="text-center py-8">
                        <FileCheck className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                        <p className="text-gray-500 mb-4">Aún no tienes certificados</p>
                        <Link href="/courses">
                            <Button variant="outline" size="sm">
                                Explorar cursos
                            </Button>
                        </Link>
                    </div>
                )}
            </CardContent>
        </Card>
    );
};

CertificateStats.displayName = 'CertificateStats';
