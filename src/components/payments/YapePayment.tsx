'use client';

import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Alert } from '@/components/ui/Alert';
import { Smartphone, Copy, CheckCircle, AlertCircle, QrCode } from 'lucide-react';
import QRCode from 'react-qr-code';
import { copyToClipboard } from '@/utils/helpers';

interface YapePaymentProps {
    amount: number;
    businessPhone: string;
    businessName: string;
    onConfirm: (phoneNumber: string, operationCode: string) => Promise<void>;
    isLoading?: boolean;
    error?: string | null;
}

export const YapePayment: React.FC<YapePaymentProps> = ({
    amount,
    businessPhone,
    businessName,
    onConfirm,
    isLoading = false,
    error,
}) => {
    const [step, setStep] = useState<'info' | 'verify'>('info');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [operationCode, setOperationCode] = useState('');
    const [copied, setCopied] = useState(false);
    const [localError, setLocalError] = useState<string | null>(null);

    const handleCopyPhone = async () => {
        const success = await copyToClipboard(businessPhone);
        if (success) {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    const handleContinue = () => {
        if (!phoneNumber || !phoneNumber.match(/^9\d{8}$/)) {
            setLocalError('Ingrese un número de celular válido (9 dígitos, empieza con 9)');
            return;
        }
        setLocalError(null);
        setStep('verify');
    };

    const handleConfirm = async () => {
        if (!operationCode) {
            setLocalError('Ingrese el código de operación de Yape');
            return;
        }
        setLocalError(null);
        await onConfirm(phoneNumber, operationCode);
    };

    const qrValue = `yape://${businessPhone}?amount=${amount}&message=Pago%20SEDIMCORP`;

    return (
        <Card variant="elevated">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Smartphone className="w-5 h-5 text-purple-600" />
                    Pagar con Yape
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

                {step === 'info' ? (
                    <div className="space-y-6">
                        {/* QR Code */}
                        <div className="flex justify-center">
                            <div className="p-4 bg-white rounded-xl shadow-md">
                                <QRCode value={qrValue} size={180} level="H" />
                            </div>
                        </div>
                        <p className="text-center text-sm text-gray-500">
                            Escanea el código QR con la app de Yape
                        </p>

                        {/* Información de pago */}
                        <div className="bg-purple-50 p-4 rounded-lg">
                            <p className="text-sm text-purple-800 mb-2">
                                <strong>Monto a pagar:</strong> S/ {amount.toFixed(2)}
                            </p>
                            <div className="flex items-center justify-between">
                                <p className="text-sm text-purple-800">
                                    <strong>Yapear al número:</strong> {businessPhone}
                                </p>
                                <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={handleCopyPhone}
                                    leftIcon={copied ? <CheckCircle className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                                >
                                    {copied ? 'Copiado' : 'Copiar'}
                                </Button>
                            </div>
                        </div>

                        {/* Datos del pagador */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Tu número de Yape
                            </label>
                            <Input
                                placeholder="987654321"
                                value={phoneNumber}
                                onChange={(e) => setPhoneNumber(e.target.value)}
                            />
                        </div>

                        <Button variant="primary" fullWidth onClick={handleContinue}>
                            Continuar
                        </Button>
                    </div>
                ) : (
                    <div className="space-y-6">
                        <div className="bg-green-50 p-4 rounded-lg text-center">
                            <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-2" />
                            <p className="text-green-700 font-medium">
                                Ya realizaste el pago por S/ {amount.toFixed(2)}
                            </p>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Código de operación Yape
                            </label>
                            <Input
                                placeholder="Ej: YAPE-1234567890"
                                value={operationCode}
                                onChange={(e) => setOperationCode(e.target.value)}
                            />
                            <p className="text-xs text-gray-500 mt-1">
                                El código se encuentra en el comprobante de Yape
                            </p>
                        </div>

                        <div className="flex gap-3">
                            <Button variant="outline" onClick={() => setStep('info')} fullWidth>
                                Volver
                            </Button>
                            <Button
                                variant="primary"
                                onClick={handleConfirm}
                                isLoading={isLoading}
                                fullWidth
                            >
                                Confirmar Pago
                            </Button>
                        </div>
                    </div>
                )}
            </CardContent>

            <CardFooter className="bg-gray-50 text-center text-xs text-gray-500">
                <p>El pago será verificado en minutos. Recibirás un correo de confirmación.</p>
            </CardFooter>
        </Card>
    );
};

YapePayment.displayName = 'YapePayment';
