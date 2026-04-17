'use client';

import React from 'react';
import { Card, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Payment } from '@/types';
import { formatDate, formatCurrency } from '@/utils/formatters';
import { CheckCircle, XCircle, Clock, AlertCircle, RefreshCw, Receipt } from 'lucide-react';

interface PaymentStatusProps {
    payment: Payment;
    onRefresh?: () => void;
    onDownloadReceipt?: () => void;
    isLoading?: boolean;
}

const statusIcons = {
    PENDING: Clock,
    PROCESSING: RefreshCw,
    COMPLETED: CheckCircle,
    FAILED: XCircle,
    REFUNDED: RefreshCw,
    CANCELLED: XCircle,
};

const statusColors = {
    PENDING: 'text-yellow-600 bg-yellow-50',
    PROCESSING: 'text-blue-600 bg-blue-50',
    COMPLETED: 'text-green-600 bg-green-50',
    FAILED: 'text-red-600 bg-red-50',
    REFUNDED: 'text-gray-600 bg-gray-50',
    CANCELLED: 'text-red-600 bg-red-50',
};

export const PaymentStatus: React.FC<PaymentStatusProps> = ({
    payment,
    onRefresh,
    onDownloadReceipt,
    isLoading = false,
}) => {
    const Icon = statusIcons[payment.status as keyof typeof statusIcons] || AlertCircle;
    const colorClass = statusColors[payment.status as keyof typeof statusColors] || 'text-gray-600 bg-gray-50';

    return (
        <Card variant="elevated">
            <CardContent className="p-6">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    {/* Icono y estado */}
                    <div className="flex items-center gap-4">
                        <div className={`w-16 h-16 rounded-full ${colorClass} flex items-center justify-center`}>
                            <Icon className="w-8 h-8" />
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold text-gray-900">
                                Estado del pago
                            </h3>
                            <Badge variant={payment.status === 'COMPLETED' ? 'success' : 'warning'} size="md">
                                {payment.status === 'PENDING' && 'Pendiente'}
                                {payment.status === 'PROCESSING' && 'Procesando'}
                                {payment.status === 'COMPLETED' && 'Completado'}
                                {payment.status === 'FAILED' && 'Fallido'}
                                {payment.status === 'REFUNDED' && 'Reembolsado'}
                                {payment.status === 'CANCELLED' && 'Cancelado'}
                            </Badge>
                        </div>
                    </div>

                    {/* Detalles del pago */}
                    <div className="text-center md:text-right">
                        <p className="text-2xl font-bold text-gray-900">
                            {formatCurrency(payment.amount)}
                        </p>
                        <p className="text-sm text-gray-500">
                            Código: {payment.payment_code}
                        </p>
                        <p className="text-xs text-gray-400">
                            {formatDate(payment.created_at)}
                        </p>
                    </div>
                </div>

                {/* Detalles adicionales */}
                {payment.status === 'COMPLETED' && (
                    <div className="mt-4 pt-4 border-t border-gray-100">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                            <div>
                                <span className="text-gray-500">Método de pago:</span>
                                <span className="ml-2 font-medium">{payment.payment_method?.name}</span>
                            </div>
                            {payment.transaction_id && (
                                <div>
                                    <span className="text-gray-500">ID Transacción:</span>
                                    <span className="ml-2 font-mono text-xs">{payment.transaction_id}</span>
                                </div>
                            )}
                            {payment.confirmed_at && (
                                <div>
                                    <span className="text-gray-500">Confirmado:</span>
                                    <span className="ml-2">{formatDate(payment.confirmed_at)}</span>
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {/* Acciones */}
                <div className="mt-4 pt-4 border-t border-gray-100 flex justify-end gap-3">
                    {payment.status === 'PENDING' && onRefresh && (
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={onRefresh}
                            isLoading={isLoading}
                            leftIcon={<RefreshCw className="w-4 h-4" />}
                        >
                            Verificar estado
                        </Button>
                    )}
                    {payment.status === 'COMPLETED' && onDownloadReceipt && (
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={onDownloadReceipt}
                            leftIcon={<Receipt className="w-4 h-4" />}
                        >
                            Descargar recibo
                        </Button>
                    )}
                </div>
            </CardContent>
        </Card>
    );
};

PaymentStatus.displayName = 'PaymentStatus';
