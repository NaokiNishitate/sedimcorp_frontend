'use client';

import React, { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ValidationResult } from '@/components/validation/ValidationResult';
import { Spinner } from '@/components/ui/Spinner';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { ArrowLeft } from 'lucide-react';
import { certificatesAPI } from '@/services/api/certificates.api';
import { CertificateValidationResponse } from '@/types';

function ValidateResultContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const [result, setResult] = useState<CertificateValidationResponse | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const hash = searchParams.get('hash');
        const code = searchParams.get('code');

        if (!hash && !code) {
            router.push('/validate');
            return;
        }

        validateCertificate(hash || code || '');
    }, [searchParams, router]);

    const validateCertificate = async (value: string) => {
        setIsLoading(true);
        try {
            const response = await certificatesAPI.validateCertificate({
                validation_hash: value,
                certificate_code: value,
            });
            setResult(response);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Error al validar el certificado');
        } finally {
            setIsLoading(false);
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

    if (isLoading) {
        return (
            <>
                <Navbar />
                <div className="min-h-screen flex items-center justify-center">
                    <Spinner size="lg" />
                </div>
                <Footer />
            </>
        );
    }

    return (
        <>
            <Navbar />
            <main className="min-h-screen bg-gray-50 py-12">
                <div className="container-custom">
                    <div className="max-w-2xl mx-auto">
                        <Button
                            variant="ghost"
                            onClick={() => router.push('/validate')}
                            leftIcon={<ArrowLeft className="w-4 h-4" />}
                            className="mb-6"
                        >
                            Nueva validación
                        </Button>

                        {error ? (
                            <Alert variant="error">
                                {error}
                            </Alert>
                        ) : result ? (
                            <ValidationResult
                                result={result}
                                onPrint={handlePrint}
                                onShare={handleShare}
                            />
                        ) : null}
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}

export default function ValidateResultPage() {
    return (
        <Suspense fallback={
            <>
                <Navbar />
                <div className="min-h-screen flex items-center justify-center">
                    <Spinner size="lg" />
                </div>
                <Footer />
            </>
        }>
            <ValidateResultContent />
        </Suspense>
    );
}
