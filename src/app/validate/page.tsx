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
        <main className="min-h-screen bg-white dark:bg-navy-950 transition-colors duration-500">
            {/* Header - Estilo Unificado */}
            <div className="relative bg-navy-700 dark:bg-navy-950 text-white py-40 md:py-56 overflow-hidden transition-all duration-700">
                {/* Background Effects - Palette: Cyber Navy & Electric Blue */}
                <div className="absolute inset-0 z-0">
                    <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary-600/20 dark:bg-primary-500/10 rounded-full blur-[120px] animate-pulse-slow"></div>
                    <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-primary-400/20 dark:bg-navy-800/40 rounded-full blur-[120px] animate-pulse-slow"></div>
                    <div className="absolute inset-0 bg-[url('/images/grid-pattern.svg')] opacity-[0.03] dark:opacity-[0.07]"></div>
                </div>

                <div className="container-custom text-center relative z-10 animate-fade-in">
                    <div className="flex justify-center mb-10">
                        <div className="bg-white/10 dark:bg-primary-500/10 backdrop-blur-md rounded-[32px] p-6 border border-white/20 shadow-2xl transition-all duration-500">
                            <Shield className="w-14 h-14 text-primary-300 dark:text-accent-400" />
                        </div>
                    </div>
                    <h1 className="text-6xl md:text-8xl lg:text-9xl font-black mb-10 leading-[0.85] tracking-tighter uppercase">
                        VALIDACIÓN <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-300 via-white to-primary-200 dark:from-primary-400 dark:via-white dark:to-primary-600">OFICIAL</span>
                    </h1>
                    <p className="text-2xl md:text-3xl text-primary-100/80 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed font-medium transition-colors duration-500">
                        Verifica la autenticidad de tus credenciales ingresando el código de validación o escaneando el código QR.
                    </p>
                </div>

                {/* Bottom transition */}
                <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-white dark:from-navy-950 to-transparent pointer-events-none"></div>
            </div>

            {/* Formulario de validación */}
            <div className="container-custom py-24">
                <div className="max-w-4xl mx-auto">
                    <div className="bg-white dark:bg-navy-900 rounded-[48px] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.08)] dark:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.4)] p-10 md:p-16 border border-gray-100 dark:border-gray-800 transition-all duration-500 relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-2 h-full bg-primary-500"></div>
                        <ValidationForm
                            onValidate={handleValidate}
                            isLoading={isValidating}
                            error={error}
                        />
                    </div>

                    {result && (
                        <div className="mt-20 animate-scale-up">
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
            <div className="bg-gray-50 dark:bg-navy-900/50 py-32 border-t border-gray-100 dark:border-gray-800/50 transition-colors duration-500">
                <div className="container-custom">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16 text-center">
                        <div className="group space-y-8 animate-fade-in">
                            <div className="w-24 h-24 bg-white dark:bg-navy-800 rounded-[32px] flex items-center justify-center mx-auto group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-xl border border-gray-100 dark:border-gray-700">
                                <CheckCircle className="w-12 h-12 text-primary-500" />
                            </div>
                            <h3 className="text-3xl font-black text-navy-700 dark:text-white tracking-tight">Validación Instantánea</h3>
                            <p className="text-gray-500 dark:text-gray-400 leading-relaxed font-medium text-lg">
                                Verifica la autenticidad del certificado en tiempo real con nuestra infraestructura cloud de alta disponibilidad.
                            </p>
                        </div>
                        <div className="group space-y-8 animate-fade-in" style={{ animationDelay: '150ms' }}>
                            <div className="w-24 h-24 bg-white dark:bg-navy-800 rounded-[32px] flex items-center justify-center mx-auto group-hover:scale-110 group-hover:-rotate-3 transition-all duration-500 shadow-xl border border-gray-100 dark:border-gray-700">
                                <Shield className="w-12 h-12 text-accent-500 dark:text-accent-400" />
                            </div>
                            <h3 className="text-3xl font-black text-navy-700 dark:text-white tracking-tight">Seguridad Blockchain</h3>
                            <p className="text-gray-500 dark:text-gray-400 leading-relaxed font-medium text-lg">
                                Certificados con hash criptográfico único y código QR de alta seguridad para prevenir falsificaciones.
                            </p>
                        </div>
                        <div className="group space-y-8 animate-fade-in" style={{ animationDelay: '300ms' }}>
                            <div className="w-24 h-24 bg-white dark:bg-navy-800 rounded-[32px] flex items-center justify-center mx-auto group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-xl border border-gray-100 dark:border-gray-700">
                                <AlertCircle className="w-12 h-12 text-primary-600 dark:text-primary-400" />
                            </div>
                            <h3 className="text-3xl font-black text-navy-700 dark:text-white tracking-tight">Detalles Completos</h3>
                            <p className="text-gray-500 dark:text-gray-400 leading-relaxed font-medium text-lg">
                                Accede a toda la información académica y profesional relacionada con la emisión oficial del documento.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
