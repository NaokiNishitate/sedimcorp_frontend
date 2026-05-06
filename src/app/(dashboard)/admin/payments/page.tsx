'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Table } from '@/components/ui/Table';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Input } from '@/components/ui/Input';
import { Search, CheckCircle, XCircle, Eye } from 'lucide-react';
import { paymentsAPI } from '@/services/api/payments.api';
import { Payment } from '@/types';
import { formatDate, formatCurrency } from '@/utils/formatters';
import { Modal } from '@/components/ui/Modal';
import toast from 'react-hot-toast';

export default function AdminPaymentsPage() {
    const [payments, setPayments] = useState<Payment[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedPayment, setSelectedPayment] = useState<Payment | null>(null);
    const [modalOpen, setModalOpen] = useState(false);

    useEffect(() => {
        fetchPayments();
    }, []);

    const fetchPayments = async () => {
        setIsLoading(true);
        try {
            const response = await paymentsAPI.getPayments();
            setPayments(Array.isArray(response?.results) ? response.results : []);
        } catch (error) {
            console.error('Error loading payments:', error);
            toast.error('Error al cargar pagos');
            setPayments([]);
        } finally {
            setIsLoading(false);
        }
    };

    const filteredPayments = (payments || []).filter(payment =>
        payment.payment_code.toLowerCase().includes(searchTerm.toLowerCase()) ||
        payment.user?.email?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleConfirm = async (payment: Payment) => {
        try {
            await paymentsAPI.confirmPayment(payment.id);
            toast.success('Pago confirmado');
            fetchPayments();
        } catch (error) {
            toast.error('Error al confirmar pago');
        }
    };

    const handleViewDetails = (payment: Payment) => {
        setSelectedPayment(payment);
        setModalOpen(true);
    };

    const columns = [
        {
            key: 'payment_code',
            title: 'Código',
            render: (value: string) => <span className="font-mono text-sm">{value}</span>,
        },
        {
            key: 'user',
            title: 'Usuario',
            render: (value: any) => value?.full_name || '-',
        },
        {
            key: 'payment_method',
            title: 'Método',
            render: (value: any) => value?.name || '-',
        },
        {
            key: 'amount',
            title: 'Monto',
            render: (value: number) => <span className="font-medium">{formatCurrency(value)}</span>,
        },
        {
            key: 'status',
            title: 'Estado',
            render: (value: string) => {
                const statuses: Record<string, { label: string; variant: any }> = {
                    PENDING: { label: 'Pendiente', variant: 'warning' },
                    PROCESSING: { label: 'Procesando', variant: 'info' },
                    COMPLETED: { label: 'Completado', variant: 'success' },
                    FAILED: { label: 'Fallido', variant: 'danger' },
                    REFUNDED: { label: 'Reembolsado', variant: 'default' },
                    CANCELLED: { label: 'Cancelado', variant: 'default' },
                };
                const status = statuses[value] || { label: value, variant: 'default' };
                return <Badge variant={status.variant}>{status.label}</Badge>;
            },
        },
        {
            key: 'created_at',
            title: 'Fecha',
            render: (value: string) => formatDate(value),
        },
        {
            key: 'actions',
            title: 'Acciones',
            render: (_: any, record: Payment) => (
                <div className="flex gap-2">
                    <Button size="sm" variant="ghost" onClick={() => handleViewDetails(record)}>
                        <Eye className="w-4 h-4" />
                    </Button>
                    {record.status === 'PENDING' && (
                        <Button size="sm" variant="ghost" className="text-green-600" onClick={() => handleConfirm(record)}>
                            <CheckCircle className="w-4 h-4" />
                        </Button>
                    )}
                </div>
            ),
        },
    ];

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-900">Pagos</h1>

            {/* Búsqueda */}
            <Card>
                <CardContent className="p-4">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <Input
                            placeholder="Buscar por código o usuario..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-9"
                        />
                    </div>
                </CardContent>
            </Card>

            {/* Tabla de pagos */}
            <Card>
                <CardContent className="p-0">
                    <Table
                        columns={columns}
                        data={filteredPayments}
                        loading={isLoading}
                        emptyMessage="No se encontraron pagos"
                    />
                </CardContent>
            </Card>

            {/* Modal de detalles */}
            <Modal
                isOpen={modalOpen}
                onClose={() => setModalOpen(false)}
                title="Detalles del Pago"
                size="md"
            >
                {selectedPayment && (
                    <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <p className="text-xs text-gray-500">Código</p>
                                <p className="font-mono">{selectedPayment.payment_code}</p>
                            </div>
                            <div>
                                <p className="text-xs text-gray-500">Estado</p>
                                <Badge variant={selectedPayment.status === 'COMPLETED' ? 'success' : 'warning'}>
                                    {selectedPayment.status}
                                </Badge>
                            </div>
                            <div>
                                <p className="text-xs text-gray-500">Usuario</p>
                                <p>{selectedPayment.user?.full_name}</p>
                            </div>
                            <div>
                                <p className="text-xs text-gray-500">Método</p>
                                <p>{selectedPayment.payment_method?.name}</p>
                            </div>
                            <div>
                                <p className="text-xs text-gray-500">Monto</p>
                                <p className="font-bold text-primary-600">{formatCurrency(selectedPayment.amount)}</p>
                            </div>
                            <div>
                                <p className="text-xs text-gray-500">Fecha</p>
                                <p>{formatDate(selectedPayment.created_at)}</p>
                            </div>
                        </div>
                        {selectedPayment.transaction_id && (
                            <div>
                                <p className="text-xs text-gray-500">ID Transacción</p>
                                <p className="font-mono text-sm">{selectedPayment.transaction_id}</p>
                            </div>
                        )}
                    </div>
                )}
            </Modal>
        </div>
    );
}
