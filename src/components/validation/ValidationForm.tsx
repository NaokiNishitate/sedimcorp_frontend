'use client';

import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Alert } from '@/components/ui/Alert';
import { QrCode, Search, AlertCircle, Camera } from 'lucide-react';
import { QRScanner } from '@/components/shared/QRScanner';

interface ValidationFormProps {
    onValidate: (hashOrCode: string) => Promise<void>;
    isLoading?: boolean;
    error?: string | null;
}

export const ValidationForm: React.FC<ValidationFormProps> = ({
    onValidate,
    isLoading = false,
    error,
}) => {
    const [inputValue, setInputValue] = useState('');
    const [showScanner, setShowScanner] = useState(false);
    const [localError, setLocalError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!inputValue.trim()) {
            setLocalError('Ingrese un código de certificado');
            return;
        }
        setLocalError(null);
        await onValidate(inputValue.trim());
    };

    const handleScan = (data: string) => {
        setInputValue(data);
        setShowScanner(false);
        onValidate(data);
    };

    return (
        <>
            <Card variant="elevated" className="border-t-4 border-t-primary-500 overflow-hidden shadow-2xl shadow-navy-900/10">
                <CardHeader className="text-center bg-white p-10 pb-6">
                    <div className="w-20 h-20 bg-primary-50 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-inner">
                        <QrCode className="w-10 h-10 text-primary-600" />
                    </div>
                    <CardTitle className="text-3xl font-bold text-navy-900">Validar Certificado</CardTitle>
                    <CardDescription className="text-navy-600 font-medium text-lg mt-2">
                        Ingrese el código del certificado o escanee el código QR para verificar su autenticidad.
                    </CardDescription>
                </CardHeader>

                <CardContent className="p-10 pt-0">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {(error || localError) && (
                            <Alert variant="error" className="bg-red-50 border-red-100 text-red-700 font-medium">
                                <AlertCircle className="w-5 h-5" />
                                <span>{error || localError}</span>
                            </Alert>
                        )}

                        <div className="flex flex-col sm:flex-row gap-4">
                            <div className="flex-1">
                                <Input
                                    placeholder="Ej: CERT-2024-XXXX"
                                    value={inputValue}
                                    onChange={(e) => setInputValue(e.target.value)}
                                    className="h-14 text-lg border-navy-100 focus:border-primary-500 text-navy-900 font-medium placeholder:text-navy-300"
                                />
                            </div>
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => setShowScanner(true)}
                                leftIcon={<Camera className="w-5 h-5" />}
                                className="h-14 px-6 border-navy-200 text-navy-700 hover:bg-navy-50 font-bold"
                            >
                                Escanear QR
                            </Button>
                        </div>

                        <Button
                            type="submit"
                            variant="primary"
                            fullWidth
                            isLoading={isLoading}
                            leftIcon={<Search className="w-6 h-6" />}
                            className="h-16 text-xl font-bold shadow-xl shadow-primary-500/30"
                        >
                            Verificar Certificado
                        </Button>
                    </form>
                </CardContent>
            </Card>

            <QRScanner
                isOpen={showScanner}
                onScan={handleScan}
                onClose={() => setShowScanner(false)}
            />
        </>
    );
};

ValidationForm.displayName = 'ValidationForm';
