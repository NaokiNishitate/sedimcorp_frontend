'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ValidationForm } from '@/components/validation/ValidationForm';
import { ValidationResult } from '@/components/validation/ValidationResult';
import { certificatesAPI } from '@/services/api/certificates.api';
import { CertificateValidationResponse } from '@/types';
import { Shield, CheckCircle, AlertCircle } from 'lucide-react';

export default function ValidatePage() {
    const router = useRouter();
    const [isValidating, setIsValidating] = useState(false);
    const [result, setResult] = useState<CertificateValidationResponse | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handleValidate = async (hashOrCode: string) => {
        setIsValidating(true);
        setError(null);
        setResult(null);

        try {
            const response = await certificatesAPI.validateCertificate({
                validation_hash: hashOrCode,
                certificate_code: hashOrCode,
            });
            setResult(response);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Error al validar el certificado');
        } finally {
            setIsValidating(false);
        }
    };

    const handlePrint = () => {
        window.print();
    };

    const handleShare = () => {
        if (result?.certificate_data && navigator.share) {
            navigator.share({
                title: 'Certificado Validado',
                text: `Certificado de ${result.certificate_data.participant_name}`,
                url: window.location.href,
            }).catch(console.error);
        }
    };

    return (
        <>
            <Navbar />
            <main className="min-h-screen bg-gray-50">
                {/* Header */}
                <div className="bg-gradient-primary text-white py-16">
                    <div className="container-custom text-center">
                        <div className="flex justify-center mb-4">
                            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                                <Shield className="w-10 h-10" />
                            </div>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold mb-4">
                            Validar Certificado
                        </h1>
                        <p className="text-lg text-white/80 max-w-2xl mx-auto">
                            Verifica la autenticidad de un certificado ingresando su código o escaneando el código QR
                        </p>
                    </div>
                </div>

                {/* Formulario de validación */}
                <div className="container-custom py-12">
                    <div className="max-w-2xl mx-auto">
                        <ValidationForm
                            onValidate={handleValidate}
                            isLoading={isValidating}
                            error={error}
                        />

                        {result && (
                            <div className="mt-8">
                                <ValidationResult
                                    result={result}
                                    onPrint={handlePrint}
                                    onShare={handleShare}
                                />
                            </div>
                        )}
                    </div>
                </div>

                {/* Información adicional */}
                <div className="bg-white py-12">
                    <div className="container-custom">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                            <div>
                                <CheckCircle className="w-12 h-12 text-primary-500 mx-auto mb-4" />
                                <h3 className="font-semibold text-gray-900 mb-2">Validación Instantánea</h3>
                                <p className="text-sm text-gray-600">
                                    Verifica la autenticidad del certificado en tiempo real
                                </p>
                            </div>
                            <div>
                                <Shield className="w-12 h-12 text-primary-500 mx-auto mb-4" />
                                <h3 className="font-semibold text-gray-900 mb-2">Seguridad Garantizada</h3>
                                <p className="text-sm text-gray-600">
                                    Certificados con hash único y código QR de seguridad
                                </p>
                            </div>
                            <div>
                                <AlertCircle className="w-12 h-12 text-primary-500 mx-auto mb-4" />
                                <h3 className="font-semibold text-gray-900 mb-2">Información Detallada</h3>
                                <p className="text-sm text-gray-600">
                                    Accede a todos los detalles del certificado y su estado
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
