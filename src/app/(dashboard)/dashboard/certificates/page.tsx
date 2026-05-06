'use client';

import React, { useState, useCallback, useMemo } from 'react';
import { useCertificates } from '@/hooks/useCertificates';
import { CertificateList } from '@/components/certificates/CertificateList';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Award, Download, Eye, TrendingUp } from 'lucide-react';
import toast from 'react-hot-toast';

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
        <div className="space-y-6">
            {/* Estadísticas */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {stats.map((stat, index) => {
                    const Icon = stat.icon;
                    return (
                        <Card key={index}>
                            <CardContent className="p-4 flex items-center gap-3">
                                <div className={`w-10 h-10 ${stat.bg} rounded-full flex items-center justify-center`}>
                                    <Icon className={`w-5 h-5 ${stat.color}`} />
                                </div>
                                <div>
                                    <p className="text-2xl font-bold">{stat.value}</p>
                                    <p className="text-xs text-gray-500">{stat.label}</p>
                                </div>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>

            {/* Lista de certificados */}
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

            {/* Mensaje si no hay certificados */}
            {!isLoading && certificates.length === 0 && (
                <Card>
                    <CardContent className="text-center py-12">
                        <Award className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                            Aún no tienes certificados
                        </h3>
                        <p className="text-gray-500 mb-4">
                            Completa cursos para obtener tus certificados digitales.
                        </p>
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
