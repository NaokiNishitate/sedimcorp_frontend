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
            <Card variant="elevated">
                <CardHeader className="text-center">
                    <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <QrCode className="w-10 h-10 text-primary-600" />
                    </div>
                    <CardTitle className="text-2xl">Validar Certificado</CardTitle>
                    <CardDescription>
                        Ingrese el código del certificado o escanee el código QR
                    </CardDescription>
                </CardHeader>

                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        {(error || localError) && (
                            <Alert variant="error">
                                <AlertCircle className="w-4 h-4" />
                                <span>{error || localError}</span>
                            </Alert>
                        )}

                        <div className="flex gap-3">
                            <div className="flex-1">
                                <Input
                                    placeholder="Código del certificado"
                                    value={inputValue}
                                    onChange={(e) => setInputValue(e.target.value)}
                                />
                            </div>
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => setShowScanner(true)}
                                leftIcon={<Camera className="w-4 h-4" />}
                            >
                                Escanear
                            </Button>
                        </div>

                        <Button
                            type="submit"
                            variant="primary"
                            fullWidth
                            isLoading={isLoading}
                            leftIcon={<Search className="w-4 h-4" />}
                        >
                            Validar Certificado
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
