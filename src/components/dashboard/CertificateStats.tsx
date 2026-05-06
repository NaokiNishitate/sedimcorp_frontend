'use client';

import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Certificate } from '@/types';
import { Award, Download, TrendingUp, FileCheck, QrCode, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/utils/helpers';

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
            label: 'Obtenidos',
            value: totalCertificates,
            icon: Award,
            color: 'text-blue-600',
            bgColor: 'bg-blue-50',
        },
        {
            label: 'Descargados',
            value: downloadedCount,
            icon: Download,
            color: 'text-green-600',
            bgColor: 'bg-green-50',
        },
        {
            label: 'Validados',
            value: validatedCount,
            icon: QrCode,
            color: 'text-purple-600',
            bgColor: 'bg-purple-50',
        },
        {
            label: 'Descargas',
            value: totalDownloads,
            icon: TrendingUp,
            color: 'text-yellow-600',
            bgColor: 'bg-yellow-50',
        },
    ];

    if (isLoading) {
        return (
            <Card className="rounded-[40px] shadow-2xl border-gray-50 overflow-hidden bg-white">
                <CardHeader className="p-8 pb-4">
                    <CardTitle className="text-2xl font-black text-navy-700 tracking-tighter">Mis Certificados</CardTitle>
                </CardHeader>
                <CardContent className="p-8 pt-4">
                    <div className="grid grid-cols-2 gap-4">
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="h-24 bg-gray-50 animate-pulse rounded-[24px]" />
                        ))}
                    </div>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card className="rounded-[40px] shadow-2xl border-gray-50 overflow-hidden bg-white">
            <CardHeader className="p-8 pb-4">
                <div className="flex justify-between items-center">
                    <CardTitle className="text-2xl font-black text-navy-700 tracking-tighter">Mis Certificados</CardTitle>
                    <Link href="/dashboard/certificates">
                        <Button variant="ghost" className="text-[10px] font-black uppercase tracking-widest text-blue-600 hover:bg-blue-50 rounded-xl">
                            Ver todos
                        </Button>
                    </Link>
                </div>
            </CardHeader>
            <CardContent className="p-8 pt-4">
                <div className="grid grid-cols-2 gap-4 mb-8">
                    {stats.map((stat, index) => {
                        const Icon = stat.icon;
                        return (
                            <div
                                key={index}
                                className="bg-gray-50/50 p-4 rounded-[24px] border border-transparent hover:border-gray-100 hover:bg-white hover:shadow-lg transition-all group"
                            >
                                <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center mb-3 transition-transform group-hover:scale-110", stat.bgColor)}>
                                    <Icon className={cn("w-5 h-5", stat.color)} />
                                </div>
                                <div className="text-2xl font-black text-navy-700 tracking-tighter">{stat.value}</div>
                                <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{stat.label}</div>
                            </div>
                        );
                    })}
                </div>

                {certificates.length > 0 && (
                    <div className="space-y-4">
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Últimos Logros</p>
                        <div className="space-y-3">
                            {certificates.slice(0, 3).map((cert) => (
                                <div
                                    key={cert.id}
                                    className="flex items-center justify-between p-4 bg-gray-50/50 hover:bg-white rounded-[20px] border border-transparent hover:border-gray-100 hover:shadow-md transition-all group"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center group-hover:bg-blue-50 transition-colors">
                                            <Award className="w-5 h-5 text-navy-700 group-hover:text-blue-600" />
                                        </div>
                                        <div className="min-w-0">
                                            <p className="text-sm font-bold text-navy-700 truncate group-hover:text-blue-600 transition-colors">{cert.course_name}</p>
                                            <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mt-0.5">{cert.certificate_code}</p>
                                        </div>
                                    </div>
                                    <Badge variant={cert.status === 'VALIDATED' ? 'success' : 'info'} size="sm" className="font-black uppercase tracking-widest text-[8px] rounded-lg">
                                        {cert.status === 'VALIDATED' ? 'Validado' : 'Activo'}
                                    </Badge>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {totalCertificates === 0 && (
                    <div className="text-center py-12 flex flex-col items-center">
                        <div className="w-20 h-20 bg-gray-50 rounded-[32px] flex items-center justify-center mb-6">
                            <FileCheck className="w-10 h-10 text-gray-300" />
                        </div>
                        <p className="text-gray-500 font-bold mb-8">Aún no has obtenido certificados</p>
                        <Link href="/courses">
                            <Button className="rounded-2xl px-8 py-6 bg-navy-900 hover:bg-blue-600 font-black uppercase tracking-widest text-xs transition-all shadow-xl shadow-navy-900/10 active:scale-95">
                                Ver cursos disponibles
                            </Button>
                        </Link>
                    </div>
                )}
            </CardContent>
        </Card>
    );
};

CertificateStats.displayName = 'CertificateStats';
