'use client';

import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Table } from '@/components/ui/Table';
import { Payment } from '@/types';
import { formatDate, formatCurrency } from '@/utils/formatters';
import { Eye, Download, Receipt } from 'lucide-react';
import Link from 'next/link';

interface PaymentHistoryProps {
    payments: Payment[];
    isLoading?: boolean;
    onViewDetails?: (payment: Payment) => void;
    onDownloadReceipt?: (payment: Payment) => void;
}

const statusConfig: Record<string, { label: string; variant: 'success' | 'warning' | 'danger' | 'info' | 'default' }> = {
    PENDING: { label: 'Pendiente', variant: 'warning' },
    PROCESSING: { label: 'Procesando', variant: 'info' },
    COMPLETED: { label: 'Completado', variant: 'success' },
    FAILED: { label: 'Fallido', variant: 'danger' },
    REFUNDED: { label: 'Reembolsado', variant: 'default' },
    CANCELLED: { label: 'Cancelado', variant: 'default' },
};

const columns = [
    {
        key: 'payment_code',
        title: 'Código',
        render: (value: string) => <span className="font-mono text-sm">{value}</span>,
    },
    {
        key: 'course',
        title: 'Curso',
        render: (value: any) => value?.title || '-',
    },
    {
        key: 'amount',
        title: 'Monto',
        render: (value: number) => <span className="font-medium">{formatCurrency(value)}</span>,
    },
    {
        key: 'payment_method',
        title: 'Método',
        render: (value: any) => value?.name || '-',
    },
    {
        key: 'status',
        title: 'Estado',
        render: (value: string) => {
            const config = statusConfig[value] || { label: value, variant: 'default' };
            return <Badge variant={config.variant}>{config.label}</Badge>;
        },
    },
    {
        key: 'created_at',
        title: 'Fecha',
        render: (value: string) => formatDate(value),
    },
];

export const PaymentHistory: React.FC<PaymentHistoryProps> = ({
    payments,
    isLoading = false,
    onViewDetails,
    onDownloadReceipt,
}) => {
    const actionColumn = {
        key: 'actions',
        title: 'Acciones',
        render: (_: any, record: Payment) => (
            <div className="flex gap-2">
                <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => onViewDetails?.(record)}
                    leftIcon={<Eye className="w-3 h-3" />}
                >
                    Ver
                </Button>
                {record.status === 'COMPLETED' && onDownloadReceipt && (
                    <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => onDownloadReceipt(record)}
                        leftIcon={<Download className="w-3 h-3" />}
                    >
                        Recibo
                    </Button>
                )}
            </div>
        ),
    };

    const allColumns = [...columns, actionColumn];

    if (isLoading) {
        return (
            <Card>
                <CardHeader>
                    <CardTitle>Historial de Pagos</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-3">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="h-16 bg-gray-100 rounded animate-pulse" />
                        ))}
                    </div>
                </CardContent>
            </Card>
        );
    }

    if (payments.length === 0) {
        return (
            <Card>
                <CardHeader>
                    <CardTitle>Historial de Pagos</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="text-center py-8">
                        <Receipt className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                        <p className="text-gray-500">No tienes pagos registrados</p>
                        <Link href="/courses">
                            <Button variant="outline" size="sm" className="mt-4">
                                Explorar cursos
                            </Button>
                        </Link>
                    </div>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Historial de Pagos</CardTitle>
            </CardHeader>
            <CardContent>
                <Table
                    columns={allColumns}
                    data={payments}
                    emptyMessage="No hay pagos registrados"
                />
            </CardContent>
        </Card>
    );
};

PaymentHistory.displayName = 'PaymentHistory';
