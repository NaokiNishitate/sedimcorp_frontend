'use client';

import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Alert } from '@/components/ui/Alert';
import { CreditCard, Lock, AlertCircle, ShieldCheck } from 'lucide-react';

interface IzipayPaymentProps {
    amount: number;
    onSubmit: (cardData: {
        card_number: string;
        card_holder: string;
        expiry_month: string;
        expiry_year: string;
        cvv: string;
    }) => Promise<void>;
    isLoading?: boolean;
    error?: string | null;
}

export const IzipayPayment: React.FC<IzipayPaymentProps> = ({
    amount,
    onSubmit,
    isLoading = false,
    error,
}) => {
    const [cardNumber, setCardNumber] = useState('');
    const [cardHolder, setCardHolder] = useState('');
    const [expiryMonth, setExpiryMonth] = useState('');
    const [expiryYear, setExpiryYear] = useState('');
    const [cvv, setCvv] = useState('');
    const [localError, setLocalError] = useState<string | null>(null);

    const formatCardNumber = (value: string) => {
        const cleaned = value.replace(/\D/g, '');
        const groups = cleaned.match(/.{1,4}/g);
        return groups ? groups.join(' ') : cleaned;
    };

    const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const raw = e.target.value.replace(/\s/g, '');
        if (raw.length <= 16) {
            setCardNumber(formatCardNumber(raw));
        }
    };

    const handleExpiryChange = (value: string, isMonth: boolean) => {
        const cleaned = value.replace(/\D/g, '');
        if (isMonth && cleaned.length <= 2) {
            setExpiryMonth(cleaned);
        } else if (!isMonth && cleaned.length <= 2) {
            setExpiryYear(cleaned);
        }
    };

    const validateForm = () => {
        const cardDigits = cardNumber.replace(/\s/g, '');
        if (cardDigits.length !== 16) {
            setLocalError('Número de tarjeta inválido (16 dígitos)');
            return false;
        }
        if (!cardHolder.trim()) {
            setLocalError('Nombre del titular requerido');
            return false;
        }
        if (!expiryMonth || !expiryYear) {
            setLocalError('Fecha de expiración requerida');
            return false;
        }
        if (cvv.length < 3) {
            setLocalError('CVV inválido');
            return false;
        }
        setLocalError(null);
        return true;
    };

    const handleSubmit = async () => {
        if (!validateForm()) return;
        await onSubmit({
            card_number: cardNumber.replace(/\s/g, ''),
            card_holder: cardHolder,
            expiry_month: expiryMonth,
            expiry_year: expiryYear,
            cvv,
        });
    };

    return (
        <Card variant="elevated">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <CreditCard className="w-5 h-5 text-green-600" />
                    Pago con Tarjeta (Izipay)
                </CardTitle>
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

                <div className="bg-green-50 p-4 rounded-lg mb-6">
                    <div className="flex justify-between items-center">
                        <div>
                            <p className="text-sm text-green-800">Monto a pagar</p>
                            <p className="text-2xl font-bold text-green-800">S/ {amount.toFixed(2)}</p>
                        </div>
                        <ShieldCheck className="w-8 h-8 text-green-600" />
                    </div>
                </div>

                <div className="space-y-4">
                    <Input
                        label="Número de tarjeta"
                        placeholder="**** **** **** ****"
                        value={cardNumber}
                        onChange={handleCardNumberChange}
                    />

                    <Input
                        label="Nombre del titular"
                        placeholder="Como aparece en la tarjeta"
                        value={cardHolder}
                        onChange={(e) => setCardHolder(e.target.value)}
                    />

                    <div className="grid grid-cols-2 gap-4">
                        <Input
                            label="Mes de expiración"
                            placeholder="MM"
                            value={expiryMonth}
                            onChange={(e) => handleExpiryChange(e.target.value, true)}
                            maxLength={2}
                        />
                        <Input
                            label="Año de expiración"
                            placeholder="YY"
                            value={expiryYear}
                            onChange={(e) => handleExpiryChange(e.target.value, false)}
                            maxLength={2}
                        />
                    </div>

                    <Input
                        label="CVV"
                        type="password"
                        placeholder="***"
                        value={cvv}
                        onChange={(e) => setCvv(e.target.value.replace(/\D/g, ''))}
                        maxLength={4}
                    />
                </div>
            </CardContent>

            <CardFooter>
                <Button
                    variant="primary"
                    fullWidth
                    onClick={handleSubmit}
                    isLoading={isLoading}
                    leftIcon={<Lock className="w-4 h-4" />}
                >
                    Pagar S/ {amount.toFixed(2)}
                </Button>
            </CardFooter>

            <CardFooter className="bg-gray-50 text-center text-xs text-gray-500">
                <p>Transacción 100% segura. Certificado PCI DSS.</p>
            </CardFooter>
        </Card>
    );
};

IzipayPayment.displayName = 'IzipayPayment';
