'use client';

import React, { useState } from 'react';
import { usePayments } from '@/hooks/usePayments';
import { PaymentHistory } from '@/components/payments/PaymentHistory';
import { PaymentStatus } from '@/components/payments/PaymentStatus';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Tabs, TabPanel } from '@/components/ui/Tabs';
import { CreditCard, History, RefreshCw } from 'lucide-react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { cn } from '@/utils/helpers';

export default function PaymentsPage() {
    const { payments, fetchPayments, isLoading } = usePayments({ autoFetch: true });
    const [selectedPayment, setSelectedPayment] = useState<any>(null);
    const [modalOpen, setModalOpen] = useState(false);

    const handleViewDetails = (payment: any) => {
        setSelectedPayment(payment);
        setModalOpen(true);
    };

    const handleRefresh = () => {
        fetchPayments();
    };

    const tabs = [
        {
            key: 'history',
            label: 'Historial',
            content: (
                <PaymentHistory
                    payments={payments}
                    isLoading={isLoading}
                    onViewDetails={handleViewDetails}
                />
            ),
        },
    ];

    return (
        <div className="space-y-10 pb-20">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="space-y-1">
                    <div className="flex items-center gap-2 mb-2">
                        <div className="w-8 h-1 bg-primary-500 rounded-full"></div>
                        <span className="text-[10px] font-black text-primary-600 dark:text-primary-400 uppercase tracking-[0.3em]">Finanzas y Pagos</span>
                    </div>
                    <h1 className="text-5xl font-black text-navy-700 dark:text-white tracking-tighter uppercase leading-none">Mis Pagos</h1>
                    <p className="text-gray-500 dark:text-navy-500 font-bold max-w-lg">Historial de transacciones, estados de confirmación y comprobantes fiscales.</p>
                </div>
            </div>

            {/* Resumen */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card className="rounded-[32px] border-none shadow-xl bg-white dark:bg-navy-900 group hover:-translate-y-1 transition-all overflow-hidden relative">
                    <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-primary-500/10 rounded-full blur-3xl opacity-20 group-hover:scale-150 transition-all"></div>
                    <CardContent className="p-8 flex items-center gap-6 relative z-10">
                        <div className="w-16 h-16 bg-primary-500/10 text-primary-600 dark:text-primary-400 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform group-hover:rotate-6">
                            <CreditCard className="w-8 h-8" />
                        </div>
                        <div className="space-y-1">
                            <p className="text-4xl font-black text-navy-700 dark:text-white tracking-tighter leading-none">{payments.length}</p>
                            <p className="text-[10px] font-black text-gray-400 dark:text-navy-500 uppercase tracking-[0.2em]">Total transacciones</p>
                        </div>
                    </CardContent>
                </Card>
                <Card className="rounded-[32px] border-none shadow-xl bg-white dark:bg-navy-900 group hover:-translate-y-1 transition-all overflow-hidden relative">
                    <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-green-500/10 rounded-full blur-3xl opacity-20 group-hover:scale-150 transition-all"></div>
                    <CardContent className="p-8 flex items-center gap-6 relative z-10">
                        <div className="w-16 h-16 bg-green-500/10 text-green-600 dark:text-green-400 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform group-hover:rotate-6">
                            <CreditCard className="w-8 h-8" />
                        </div>
                        <div className="space-y-1">
                            <p className="text-4xl font-black text-navy-700 dark:text-white tracking-tighter leading-none">
                                {payments.filter(p => p.status === 'COMPLETED').length}
                            </p>
                            <p className="text-[10px] font-black text-gray-400 dark:text-navy-500 uppercase tracking-[0.2em]">Pagos completados</p>
                        </div>
                    </CardContent>
                </Card>
                <Card className="rounded-[32px] border-none shadow-xl bg-white dark:bg-navy-900 group hover:-translate-y-1 transition-all overflow-hidden relative">
                    <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-yellow-500/10 rounded-full blur-3xl opacity-20 group-hover:scale-150 transition-all"></div>
                    <CardContent className="p-8 flex items-center gap-6 relative z-10">
                        <div className="w-16 h-16 bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform group-hover:rotate-6">
                            <RefreshCw className="w-8 h-8" />
                        </div>
                        <div className="space-y-1">
                            <p className="text-4xl font-black text-navy-700 dark:text-white tracking-tighter leading-none">
                                {payments.filter(p => p.status === 'PENDING').length}
                            </p>
                            <p className="text-[10px] font-black text-gray-400 dark:text-navy-500 uppercase tracking-[0.2em]">Pagos pendientes</p>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Tabs de pagos */}
            <Card className="rounded-[32px] border-none shadow-2xl overflow-hidden bg-white dark:bg-navy-900 transition-colors">
                <CardHeader className="p-8 pb-4 flex flex-row items-center justify-between">
                    <CardTitle className="text-xl font-black text-navy-700 dark:text-white uppercase tracking-tighter">Gestión Financiera</CardTitle>
                    <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={handleRefresh}
                        className="text-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/10 rounded-xl px-4"
                        leftIcon={<RefreshCw className={cn("w-4 h-4", isLoading && "animate-spin")} />}
                    >
                        Actualizar
                    </Button>
                </CardHeader>
                <CardContent className="p-8 pt-4">
                    <Tabs tabs={tabs} defaultActiveKey="history" />
                </CardContent>
            </Card>

            {/* Modal de detalles del pago */}
            <Modal
                isOpen={modalOpen}
                onClose={() => setModalOpen(false)}
                title="Detalles del Pago"
                size="md"
            >
                {selectedPayment && (
                    <PaymentStatus payment={selectedPayment} onRefresh={handleRefresh} />
                )}
            </Modal>
        </div>
    );
}
