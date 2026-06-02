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
        <div className="space-y-10 pb-20">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                <div className="space-y-1">
                    <div className="flex items-center gap-2 mb-2">
                        <div className="w-8 h-1 bg-primary-500 rounded-full"></div>
                        <span className="text-[10px] font-black text-primary-600 dark:text-primary-400 uppercase tracking-[0.3em]">Registro Nacional</span>
                    </div>
                    <h1 className="text-5xl font-black text-navy-700 dark:text-white tracking-tighter uppercase leading-none">Certificados</h1>
                    <p className="text-gray-500 dark:text-navy-500 font-bold max-w-lg">Control maestro de emisión, validación y gestión de registros académicos oficiales.</p>
                </div>
                <Button
                    variant="outline"
                    onClick={() => router.push('/admin/certificates/batch')}
                    className="border-2 border-primary-500 text-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/10 rounded-2xl px-10 py-7 transition-all font-black uppercase text-xs tracking-widest shadow-xl shadow-primary-500/10 active:scale-95"
                    leftIcon={<FileText className="w-5 h-5" />}
                >
                    Generación Masiva
                </Button>
            </div>

            {/* Búsqueda - More Integrated */}
            <div className="bg-white dark:bg-navy-900 p-6 rounded-[24px] shadow-sm border border-gray-100 dark:border-navy-800">
                <div className="relative group max-w-2xl">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-primary-500 transition-colors" />
                    <Input
                        placeholder="Buscar por código, participante o curso..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-12 py-6 bg-gray-50/50 dark:bg-navy-800/50 border-none rounded-2xl focus:ring-2 focus:ring-primary-500/20 transition-all text-base"
                    />
                </div>
            </div>

            {/* Tabla de certificados */}
            <Card className="rounded-[32px] border-none shadow-xl overflow-hidden bg-white dark:bg-navy-900">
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
