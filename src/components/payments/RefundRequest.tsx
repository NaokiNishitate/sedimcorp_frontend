'use client';

import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Button } from '@/components/ui/Button';
import { Alert } from '@/components/ui/Alert';
import { Payment } from '@/types';
import { formatCurrency } from '@/utils/formatters';
import { AlertCircle, RefreshCw } from 'lucide-react';

interface RefundRequestProps {
    payment: Payment;
    onSubmit: (amount: number, reason: string, reasonText?: string) => Promise<void>;
    isLoading?: boolean;
    error?: string | null;
}

const reasonOptions = [
    { value: 'DUPLICATE', label: 'Pago duplicado' },
    { value: 'CANCELLATION', label: 'Cancelación del curso' },
    { value: 'ERROR', label: 'Error en el monto' },
    { value: 'OTHER', label: 'Otro motivo' },
];

export const RefundRequest: React.FC<RefundRequestProps> = ({
    payment,
    onSubmit,
    isLoading = false,
    error,
}) => {
    const [amount, setAmount] = useState(payment.amount.toString());
    const [reason, setReason] = useState('');
    const [reasonText, setReasonText] = useState('');
    const [localError, setLocalError] = useState<string | null>(null);
    const [submitted, setSubmitted] = useState(false);

    const maxAmount = payment.amount;
    const amountNumber = parseFloat(amount);

    const validateForm = () => {
        if (!reason) {
            setLocalError('Seleccione un motivo');
            return false;
        }
        if (isNaN(amountNumber) || amountNumber <= 0) {
            setLocalError('Ingrese un monto válido');
            return false;
        }
        if (amountNumber > maxAmount) {
            setLocalError(`El monto no puede exceder ${formatCurrency(maxAmount)}`);
            return false;
        }
        if (reason === 'OTHER' && !reasonText.trim()) {
            setLocalError('Describa el motivo del reembolso');
            return false;
        }
        setLocalError(null);
        return true;
    };

    const handleSubmit = async () => {
        if (!validateForm()) return;
        await onSubmit(amountNumber, reason, reasonText);
        setSubmitted(true);
    };

    if (submitted) {
        return (
            <Card>
                <CardContent className="text-center py-8">
                    <RefreshCw className="w-12 h-12 text-primary-500 mx-auto mb-3 animate-pulse" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Solicitud enviada</h3>
                    <p className="text-gray-600 mb-4">
                        Tu solicitud de reembolso ha sido registrada. Te contactaremos en las próximas 48 horas.
                    </p>
                    <p className="text-sm text-gray-500">
                        Número de solicitud: REF-{Date.now().toString().slice(-8)}
                    </p>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card variant="elevated">
            <CardHeader>
                <CardTitle>Solicitar Reembolso</CardTitle>
            </CardHeader>

            <CardContent>
                {error && (
                    <Alert variant="error" className="mb-4">
                        <AlertCircle className="w-4 h-4" />
                        <span>{error}</span>
                    </Alert>
                )}

                {localError && (
                    <Alert variant="error" className="mb-4">
                        <AlertCircle className="w-4 h-4" />
                        <span>{localError}</span>
                    </Alert>
                )}

                <div className="bg-gray-50 p-4 rounded-lg mb-6">
                    <div className="flex justify-between mb-2">
                        <span className="text-gray-600">Pago original:</span>
                        <span className="font-medium">{payment.payment_code}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-gray-600">Monto pagado:</span>
                        <span className="font-bold text-primary-600">{formatCurrency(payment.amount)}</span>
                    </div>
                </div>

                <div className="space-y-4">
                    <Input
                        label="Monto a reembolsar"
                        type="number"
                        step="0.01"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        helperText={`Máximo: ${formatCurrency(maxAmount)}`}
                    />

                    <Select
                        label="Motivo del reembolso"
                        options={reasonOptions}
                        value={reason}
                        onChange={(e) => setReason(e.target.value)}
                    />

                    {reason === 'OTHER' && (
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Describa el motivo
                            </label>
                            <textarea
                                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                                rows={4}
                                placeholder="Explique detalladamente el motivo del reembolso..."
                                value={reasonText}
                                onChange={(e) => setReasonText(e.target.value)}
                            />
                        </div>
                    )}
                </div>
            </CardContent>

            <CardFooter>
                <Button
                    variant="primary"
                    fullWidth
                    onClick={handleSubmit}
                    isLoading={isLoading}
                >
                    Solicitar Reembolso
                </Button>
            </CardFooter>
        </Card>
    );
};

RefundRequest.displayName = 'RefundRequest';
