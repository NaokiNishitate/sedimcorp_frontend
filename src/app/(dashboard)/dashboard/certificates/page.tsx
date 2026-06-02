'use client';

import React, { useState, useCallback, useMemo } from 'react';
import { useCertificates } from '@/hooks/useCertificates';
import { CertificateList } from '@/components/certificates/CertificateList';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Award, Download, Eye, TrendingUp } from 'lucide-react';
import toast from 'react-hot-toast';
import { cn } from '@/utils/helpers';

export default function MyCertificatesPage() {
    const {
        certificates,
        isLoading,
        pagination,
        fetchCertificates,
        downloadCertificate,
        filters,
        updateFilters,
    } = useCertificates({ autoFetch: true });

    const [downloadingId, setDownloadingId] = useState<string | null>(null);

    // Calcular estadísticas de forma memorizada
    const stats = useMemo(() => {
        const totalCertificates = certificates.length;
        const downloadedCount = certificates.filter(c => c.downloaded_count > 0).length;
        const validatedCount = certificates.filter(c => c.status === 'VALIDATED').length;
        const totalDownloads = certificates.reduce((sum, c) => sum + c.downloaded_count, 0);

        return [
            { label: 'Certificados', value: totalCertificates, icon: Award, color: 'text-primary-600', bg: 'bg-primary-100' },
            { label: 'Descargados', value: downloadedCount, icon: Download, color: 'text-green-600', bg: 'bg-green-100' },
            { label: 'Validados', value: validatedCount, icon: Eye, color: 'text-blue-600', bg: 'bg-blue-100' },
            { label: 'Total descargas', value: totalDownloads, icon: TrendingUp, color: 'text-yellow-600', bg: 'bg-yellow-100' },
        ];
    }, [certificates]);

    const handleDownload = useCallback(async (id: string) => {
        setDownloadingId(id);
        try {
            await downloadCertificate(id);
            toast.success('Certificado descargado');
            fetchCertificates(pagination.currentPage);
        } catch (error) {
            toast.error('Error al descargar el certificado');
        } finally {
            setDownloadingId(null);
        }
    }, [downloadCertificate, fetchCertificates, pagination.currentPage]);

    const handleValidate = useCallback((id: string) => {
        const cert = certificates.find(c => c.id === id);
        if (cert) {
            window.open(`/certificates/${cert.certificate_code}`, '_blank');
        }
    }, [certificates]);

    const handleSearch = useCallback((query: string) => {
        updateFilters({ search: query });
    }, [updateFilters]);

    const handleFilterChange = useCallback((filter: string, value: any) => {
        updateFilters({ [filter]: value });
    }, [updateFilters]);

    const handlePageChange = useCallback((page: number) => {
        fetchCertificates(page);
    }, [fetchCertificates]);

    return (
        <div className="space-y-10 pb-20">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="space-y-1">
                    <div className="flex items-center gap-2 mb-2">
                        <div className="w-8 h-1 bg-primary-500 rounded-full"></div>
                        <span className="text-[10px] font-black text-primary-600 dark:text-primary-400 uppercase tracking-[0.3em]">Centro de Logros</span>
                    </div>
                    <h1 className="text-5xl font-black text-navy-700 dark:text-white tracking-tighter uppercase leading-none">Mis Certificados</h1>
                    <p className="text-gray-500 dark:text-navy-500 font-bold max-w-lg">Gestiona, descarga y comparte tus certificaciones oficiales emitidas por SEDIMCORP.</p>
                </div>
                
                <div className="flex items-center gap-3">
                    <div className="hidden sm:flex -space-x-3">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="w-10 h-10 rounded-full border-4 border-gray-50 dark:border-navy-950 bg-navy-100 dark:bg-navy-800 flex items-center justify-center">
                                <Award className="w-4 h-4 text-navy-400" />
                            </div>
                        ))}
                    </div>
                    <p className="text-[10px] font-black text-navy-400 dark:text-navy-500 uppercase tracking-widest ml-2">Historial Completo</p>
                </div>
            </div>

            {/* Estadísticas */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => {
                    const Icon = stat.icon;
                    return (
                        <Card key={index} className="rounded-[32px] border-none shadow-xl bg-white dark:bg-navy-900 group hover:-translate-y-1 transition-all overflow-hidden relative">
                            {/* Decoración de fondo */}
                            <div className={cn(
                                "absolute -right-4 -bottom-4 w-24 h-24 rounded-full blur-3xl opacity-20 transition-all group-hover:scale-150",
                                stat.color.replace('text-', 'bg-')
                            )}></div>
                            
                            <CardContent className="p-8 flex items-center gap-6 relative z-10">
                                <div className={cn(
                                    "w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg transition-transform group-hover:rotate-6",
                                    stat.bg.replace('100', '500/10'),
                                    stat.color
                                )}>
                                    <Icon className="w-8 h-8" />
                                </div>
                                <div className="space-y-1">
                                    <p className="text-4xl font-black text-navy-700 dark:text-white tracking-tighter leading-none">{stat.value}</p>
                                    <p className="text-[10px] font-black text-gray-400 dark:text-navy-500 uppercase tracking-[0.2em]">{stat.label}</p>
                                </div>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>

            {/* Lista de certificados */}
            <div className="bg-white/50 dark:bg-navy-900/50 backdrop-blur-xl rounded-[40px] shadow-2xl overflow-hidden border border-gray-100 dark:border-navy-800 transition-all p-2">
                <div className="bg-white dark:bg-navy-900 rounded-[36px] p-6 sm:p-10">
                    <CertificateList
                        certificates={certificates}
                        isLoading={isLoading}
                        pagination={{
                            currentPage: pagination.currentPage,
                            totalPages: pagination.totalPages,
                            totalItems: pagination.count,
                        }}
                        onPageChange={handlePageChange}
                        onSearch={handleSearch}
                        onFilterChange={handleFilterChange}
                        onDownload={handleDownload}
                        onValidate={handleValidate}
                    />
                </div>
            </div>

            {/* Mensaje si no hay certificados */}
            {!isLoading && certificates.length === 0 && (
                <Card className="rounded-[40px] border-none shadow-2xl bg-white dark:bg-navy-900 overflow-hidden">
                    <CardContent className="text-center py-20 px-8 relative">
                        <div className="absolute inset-0 bg-blue-50/20 dark:bg-blue-900/5 blur-3xl rounded-full"></div>
                        <div className="relative z-10">
                            <div className="w-24 h-24 bg-gray-50 dark:bg-navy-800 rounded-[32px] flex items-center justify-center mx-auto mb-8 shadow-inner">
                                <Award className="w-12 h-12 text-gray-300 dark:text-navy-700" />
                            </div>
                            <h3 className="text-2xl font-black text-navy-700 dark:text-white tracking-tighter mb-3 uppercase">
                                Aún no tienes certificados
                            </h3>
                            <p className="text-gray-500 dark:text-gray-400 font-medium max-w-sm mx-auto leading-relaxed">
                                Sigue avanzando en tus cursos inscritos para obtener tus certificaciones oficiales firmadas por SEDIMCORP.
                            </p>
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
