'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Table } from '@/components/ui/Table';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Input } from '@/components/ui/Input';
import { Search, FileText, Download, Eye, Trash2 } from 'lucide-react';
import { certificatesAPI } from '@/services/api/certificates.api';
import { Certificate } from '@/types';
import { formatDate } from '@/utils/formatters';
import toast from 'react-hot-toast';

export default function AdminCertificatesPage() {
    const router = useRouter();
    const [certificates, setCertificates] = useState<Certificate[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchCertificates();
    }, []);

    const fetchCertificates = async () => {
        setIsLoading(true);
        try {
            const response = await certificatesAPI.getCertificates();
            setCertificates(Array.isArray(response.results) ? response.results : []);
        } catch (error) {
            toast.error('Error al cargar certificados');
            setCertificates([]);
        } finally {
            setIsLoading(false);
        }
    };

    const filteredCertificates = (certificates || []).filter(cert =>
        cert.certificate_code.toLowerCase().includes(searchTerm.toLowerCase()) ||
        cert.participant_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        cert.course_name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleDownload = async (id: string) => {
        try {
            await certificatesAPI.downloadCertificate(id);
            toast.success('Certificado descargado');
        } catch (error) {
            toast.error('Error al descargar');
        }
    };

    const columns = [
        {
            key: 'certificate_code',
            title: 'Código',
            render: (value: string) => <span className="font-mono text-sm">{value}</span>,
        },
        {
            key: 'participant_name',
            title: 'Participante',
            render: (value: string) => <span className="font-medium">{value}</span>,
        },
        {
            key: 'course_name',
            title: 'Curso',
            render: (value: string) => <span className="text-gray-600">{value}</span>,
        },
        {
            key: 'issue_date',
            title: 'Emisión',
            render: (value: string) => formatDate(value),
        },
        {
            key: 'status',
            title: 'Estado',
            render: (value: string) => {
                const statuses: Record<string, { label: string; variant: any }> = {
                    PENDING: { label: 'Pendiente', variant: 'warning' },
                    GENERATED: { label: 'Generado', variant: 'info' },
                    DOWNLOADED: { label: 'Descargado', variant: 'success' },
                    VALIDATED: { label: 'Validado', variant: 'success' },
                    CANCELLED: { label: 'Anulado', variant: 'danger' },
                };
                const status = statuses[value] || { label: value, variant: 'default' };
                return <Badge variant={status.variant}>{status.label}</Badge>;
            },
        },
        {
            key: 'downloaded_count',
            title: 'Descargas',
            render: (value: number) => value,
        },
        {
            key: 'actions',
            title: 'Acciones',
            render: (_: any, record: Certificate) => (
                <div className="flex gap-2">
                    <Button size="sm" variant="ghost" onClick={() => router.push(`/certificates/${record.certificate_code}`)}>
                        <Eye className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => handleDownload(record.id)}>
                        <Download className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="ghost" className="text-red-600">
                        <Trash2 className="w-4 h-4" />
                    </Button>
                </div>
            ),
        },
    ];

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h1 className="text-2xl font-bold text-gray-900">Certificados</h1>
                <Button
                    variant="outline"
                    leftIcon={<FileText className="w-4 h-4" />}
                    onClick={() => router.push('/admin/certificates/batch')}
                >
                    Generación Masiva
                </Button>
            </div>

            {/* Búsqueda */}
            <Card>
                <CardContent className="p-4">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <Input
                            placeholder="Buscar por código, participante o curso..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-9"
                        />
                    </div>
                </CardContent>
            </Card>

            {/* Tabla de certificados */}
            <Card>
                <CardContent className="p-0">
                    <Table
                        columns={columns}
                        data={filteredCertificates}
                        loading={isLoading}
                        emptyMessage="No se encontraron certificados"
                    />
                </CardContent>
            </Card>
        </div>
    );
}
