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
        <div className="space-y-6">
            {/* Resumen */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card>
                    <CardContent className="p-4 flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                            <CreditCard className="w-5 h-5 text-primary-600" />
                        </div>
                        <div>
                            <p className="text-2xl font-bold">{payments.length}</p>
                            <p className="text-sm text-gray-500">Total pagos</p>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-4 flex items-center gap-3">
                        <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                            <CreditCard className="w-5 h-5 text-green-600" />
                        </div>
                        <div>
                            <p className="text-2xl font-bold">
                                {payments.filter(p => p.status === 'COMPLETED').length}
                            </p>
                            <p className="text-sm text-gray-500">Pagos completados</p>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-4 flex items-center gap-3">
                        <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                            <RefreshCw className="w-5 h-5 text-yellow-600" />
                        </div>
                        <div>
                            <p className="text-2xl font-bold">
                                {payments.filter(p => p.status === 'PENDING').length}
                            </p>
                            <p className="text-sm text-gray-500">Pagos pendientes</p>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Tabs de pagos */}
            <Card>
                <CardHeader>
                    <CardTitle>Gestión de Pagos</CardTitle>
                </CardHeader>
                <CardContent>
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
