'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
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
        <main className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="relative bg-gradient-to-br from-[#2c3c5f] via-[#3a4d6f] to-[#4375b9] text-white py-32 md:py-48 overflow-hidden">
                {/* Grid Pattern Background */}
                <div className="absolute inset-0 opacity-10">
                    <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                            <pattern
                                id="grid-validate"
                                width="40"
                                height="40"
                                patternUnits="userSpaceOnUse"
                            >
                                <path
                                    d="M 40 0 L 0 0 0 40"
                                    fill="none"
                                    stroke="white"
                                    strokeWidth="0.5"
                                />
                            </pattern>
                        </defs>
                        <rect width="100%" height="100%" fill="url(#grid-validate)" />
                    </svg>
                </div>

                {/* Blur Decorative Elements */}
                <div className="absolute top-10 right-0 w-80 h-80 bg-[#4375b9] rounded-full blur-[120px] opacity-20 animate-pulse-slow"></div>
                <div className="absolute bottom-10 left-0 w-80 h-80 bg-[#2c3c5f] rounded-full blur-[120px] opacity-20 animate-pulse-slow"></div>

                <div className="container-custom text-center relative z-10 animate-fade-in">
                    <div className="flex justify-center mb-8">
                        <div className="bg-white/10 backdrop-blur-md rounded-3xl p-5 border border-white/20 shadow-2xl">
                            <Shield className="w-12 h-12 text-blue-300" />
                        </div>
                    </div>
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-8 leading-tight tracking-tight">
                        Validación <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-blue-200">Oficial</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-blue-100/80 max-w-2xl mx-auto leading-relaxed font-medium">
                        Verifica la autenticidad de tus credenciales ingresando el código de validación o escaneando el código QR.
                    </p>
                </div>
            </div>

            {/* Formulario de validación */}
            <div className="container-custom py-20">
                <div className="max-w-3xl mx-auto">
                    <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 border border-gray-100">
                        <ValidationForm
                            onValidate={handleValidate}
                            isLoading={isValidating}
                            error={error}
                        />
                    </div>

                    {result && (
                        <div className="mt-16 animate-scale-up">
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
            <div className="bg-white py-24 border-t border-gray-100">
                <div className="container-custom">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-16 text-center">
                        <div className="group">
                            <div className="w-20 h-20 bg-navy-50 rounded-2xl flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-transform shadow-inner">
                                <CheckCircle className="w-10 h-10 text-navy-500" />
                            </div>
                            <h3 className="text-2xl font-bold text-navy-700 mb-4">Validación Instantánea</h3>
                            <p className="text-gray-600 leading-relaxed">
                                Verifica la autenticidad del certificado en tiempo real con nuestra infraestructura cloud.
                            </p>
                        </div>
                        <div className="group">
                            <div className="w-20 h-20 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-transform shadow-inner">
                                <Shield className="w-10 h-10 text-blue-500" />
                            </div>
                            <h3 className="text-2xl font-bold text-navy-700 mb-4">Seguridad Blockchain</h3>
                            <p className="text-gray-600 leading-relaxed">
                                Certificados con hash criptográfico único y código QR de alta seguridad.
                            </p>
                        </div>
                        <div className="group">
                            <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-transform shadow-inner">
                                <AlertCircle className="w-10 h-10 text-navy-700" />
                            </div>
                            <h3 className="text-2xl font-bold text-navy-700 mb-4">Detalles Completos</h3>
                            <p className="text-gray-600 leading-relaxed">
                                Accede a toda la información académica relacionada con la emisión del documento.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
