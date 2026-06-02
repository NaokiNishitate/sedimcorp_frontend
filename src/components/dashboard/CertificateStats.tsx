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
            color: 'text-blue-600 dark:text-blue-400',
            bgColor: 'bg-blue-50 dark:bg-blue-500/10',
        },
        {
            label: 'Descargados',
            value: downloadedCount,
            icon: Download,
            color: 'text-green-600 dark:text-green-400',
            bgColor: 'bg-green-50 dark:bg-green-500/10',
        },
        {
            label: 'Validados',
            value: validatedCount,
            icon: QrCode,
            color: 'text-purple-600 dark:text-purple-400',
            bgColor: 'bg-purple-50 dark:bg-purple-500/10',
        },
        {
            label: 'Descargas',
            value: totalDownloads,
            icon: TrendingUp,
            color: 'text-yellow-600 dark:text-yellow-400',
            bgColor: 'bg-yellow-50 dark:bg-yellow-500/10',
        },
    ];

    if (isLoading) {
        return (
            <Card className="rounded-[40px] shadow-2xl border-none overflow-hidden bg-white dark:bg-navy-900 transition-colors">
                <CardHeader className="p-10 pb-4">
                    <CardTitle className="text-3xl font-black text-navy-700 dark:text-white tracking-tighter uppercase">Certificaciones</CardTitle>
                </CardHeader>
                <CardContent className="p-10 pt-4">
                    <div className="grid grid-cols-2 gap-6">
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="h-28 bg-gray-50 dark:bg-navy-800 animate-pulse rounded-[28px]" />
                        ))}
                    </div>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card className="rounded-[40px] shadow-2xl border-none overflow-hidden bg-white dark:bg-navy-900 transition-colors h-full">
            <CardHeader className="p-10 pb-4">
                <div className="flex justify-between items-center">
                    <CardTitle className="text-3xl font-black text-navy-700 dark:text-white tracking-tighter uppercase">Certificaciones</CardTitle>
                    <Link href="/dashboard/certificates">
                        <Button variant="ghost" className="text-[10px] font-black uppercase tracking-widest text-primary-500 hover:bg-primary-50 dark:hover:bg-primary-500/10 rounded-xl px-4">
                            Ver todos
                        </Button>
                    </Link>
                </div>
            </CardHeader>
            <CardContent className="p-10 pt-4">
                <div className="grid grid-cols-2 gap-6 mb-10">
                    {stats.map((stat, index) => {
                        const Icon = stat.icon;
                        return (
                            <div
                                key={index}
                                className="bg-gray-50/50 dark:bg-navy-800/50 p-6 rounded-[28px] border border-transparent hover:border-gray-100 dark:hover:border-navy-700 hover:bg-white dark:hover:bg-navy-800 hover:shadow-xl transition-all group"
                            >
                                <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110 shadow-sm", stat.bgColor)}>
                                    <Icon className={cn("w-6 h-6", stat.color)} />
                                </div>
                                <div className="text-3xl font-black text-navy-700 dark:text-white tracking-tighter">{stat.value}</div>
                                <div className="text-[10px] font-black text-gray-400 dark:text-navy-500 uppercase tracking-widest mt-1">{stat.label}</div>
                            </div>
                        );
                    })}
                </div>

                {certificates.length > 0 && (
                    <div className="space-y-6">
                        <div className="flex items-center gap-2 mb-2">
                            <div className="w-6 h-1 bg-primary-500 rounded-full"></div>
                            <p className="text-[10px] font-black text-gray-400 dark:text-navy-500 uppercase tracking-[0.2em]">Últimos Logros</p>
                        </div>
                        <div className="space-y-4">
                            {certificates.slice(0, 3).map((cert) => (
                                <div
                                    key={cert.id}
                                    className="flex items-center justify-between p-5 bg-gray-50/50 dark:bg-navy-800/30 hover:bg-white dark:hover:bg-navy-800 rounded-[24px] border border-transparent hover:border-gray-100 dark:hover:border-navy-700 hover:shadow-lg transition-all group"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 bg-white dark:bg-navy-900 rounded-2xl shadow-sm flex items-center justify-center group-hover:bg-primary-50 dark:group-hover:bg-primary-500/10 transition-colors">
                                            <Award className="w-6 h-6 text-navy-700 dark:text-gray-300 group-hover:text-primary-500 transition-colors" />
                                        </div>
                                        <div className="min-w-0">
                                            <p className="text-sm font-black text-navy-700 dark:text-white truncate group-hover:text-primary-500 transition-colors uppercase tracking-tighter">{cert.course_name}</p>
                                            <p className="text-[9px] font-black text-gray-400 dark:text-navy-500 uppercase tracking-widest mt-1">{cert.certificate_code}</p>
                                        </div>
                                    </div>
                                    <Badge variant={cert.status === 'VALIDATED' ? 'success' : 'info'} size="sm" className="font-black uppercase tracking-widest text-[8px] rounded-xl px-3 py-1">
                                        {cert.status === 'VALIDATED' ? 'Validado' : 'Activo'}
                                    </Badge>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {totalCertificates === 0 && (
                    <div className="text-center py-16 flex flex-col items-center">
                        <div className="w-24 h-24 bg-gray-50 dark:bg-navy-800 rounded-[36px] flex items-center justify-center mb-8 shadow-inner">
                            <FileCheck className="w-12 h-12 text-gray-300 dark:text-navy-700" />
                        </div>
                        <h3 className="text-xl font-black text-navy-700 dark:text-white uppercase tracking-tighter mb-2">Sin certificados aún</h3>
                        <p className="text-gray-500 dark:text-navy-500 font-bold mb-10 max-w-[240px] mx-auto text-sm leading-relaxed">Completa tus cursos para obtener certificaciones oficiales.</p>
                        <Link href="/courses">
                            <Button className="rounded-2xl px-10 py-7 bg-navy-900 dark:bg-primary-600 hover:bg-primary-600 dark:hover:bg-primary-500 font-black uppercase tracking-widest text-xs transition-all shadow-xl shadow-primary-500/20 active:scale-95 text-white">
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
