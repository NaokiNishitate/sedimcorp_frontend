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
        <div className="space-y-10 pb-20">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                <div className="space-y-1">
                    <div className="flex items-center gap-2 mb-2">
                        <div className="w-8 h-1 bg-primary-500 rounded-full"></div>
                        <span className="text-[10px] font-black text-primary-600 dark:text-primary-400 uppercase tracking-[0.3em]">Gestión Financiera</span>
                    </div>
                    <h1 className="text-5xl font-black text-navy-700 dark:text-white tracking-tighter uppercase leading-none">Pagos</h1>
                    <p className="text-gray-500 dark:text-navy-500 font-bold max-w-lg">Monitoreo maestro de ingresos, transacciones y auditoría de recaudación.</p>
                </div>
            </div>

            {/* Búsqueda - More Integrated */}
            <div className="bg-white dark:bg-navy-900 p-6 rounded-[24px] shadow-sm border border-gray-100 dark:border-navy-800">
                <div className="relative group max-w-2xl">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-primary-500 transition-colors" />
                    <Input
                        placeholder="Buscar por código de pago o correo de usuario..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-12 py-6 bg-gray-50/50 dark:bg-navy-800/50 border-none rounded-2xl focus:ring-2 focus:ring-primary-500/20 transition-all text-base"
                    />
                </div>
            </div>

            {/* Tabla de pagos */}
            <Card className="rounded-[32px] border-none shadow-xl overflow-hidden bg-white dark:bg-navy-900">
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
                title="Detalles de la Transacción"
                size="md"
            >
                {selectedPayment && (
                    <div className="space-y-6 p-2">
                        <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-1">
                                <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Código de Pago</p>
                                <p className="font-mono text-lg font-bold text-navy-700 dark:text-white">{selectedPayment.payment_code}</p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Estado Actual</p>
                                <Badge variant={selectedPayment.status === 'COMPLETED' ? 'success' : 'warning'} size="md" rounded>
                                    {selectedPayment.status}
                                </Badge>
                            </div>
                            <div className="space-y-1">
                                <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Cliente / Usuario</p>
                                <p className="font-bold text-navy-700 dark:text-white">{selectedPayment.user?.full_name}</p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Método de Pago</p>
                                <p className="font-bold text-navy-700 dark:text-white">{selectedPayment.payment_method?.name}</p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Monto Total</p>
                                <p className="text-2xl font-black text-primary-500">{formatCurrency(selectedPayment.amount)}</p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Fecha de Registro</p>
                                <p className="font-bold text-navy-700 dark:text-white">{formatDate(selectedPayment.created_at)}</p>
                            </div>
                        </div>
                        
                        {selectedPayment.transaction_id && (
                            <div className="p-4 bg-gray-50 dark:bg-navy-800 rounded-2xl border border-gray-100 dark:border-navy-700">
                                <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">ID de Transacción Pasarela</p>
                                <p className="font-mono text-sm break-all text-navy-600 dark:text-primary-300">{selectedPayment.transaction_id}</p>
                            </div>
                        )}

                        {selectedPayment.status === 'PENDING' && (
                            <div className="pt-4 flex gap-3">
                                <Button 
                                    className="flex-1 bg-green-500 hover:bg-green-600 text-white rounded-xl py-6 font-bold"
                                    onClick={() => handleConfirm(selectedPayment)}
                                    leftIcon={<CheckCircle className="w-5 h-5" />}
                                >
                                    Confirmar Pago Manual
                                </Button>
                                <Button 
                                    variant="ghost" 
                                    className="flex-1 text-red-500 hover:bg-red-50 rounded-xl py-6 font-bold"
                                    onClick={() => setModalOpen(false)}
                                >
                                    Cerrar
                                </Button>
                            </div>
                        )}
                    </div>
                )}
            </Modal>
        </div>
    );
}
