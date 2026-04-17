'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { CertificatePreview } from '@/components/certificates/CertificatePreview';
import { CertificateQR } from '@/components/certificates/CertificateQR';
import { Spinner } from '@/components/ui/Spinner';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { ArrowLeft } from 'lucide-react';
import { certificatesAPI } from '@/services/api/certificates.api';
import { Certificate } from '@/types';
import toast from 'react-hot-toast';

export default function PublicCertificatePage() {
    const params = useParams();
    const router = useRouter();
    const [certificate, setCertificate] = useState<Certificate | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (params.code) {
            fetchCertificate();
        }
    }, [params.code]);

    const fetchCertificate = async () => {
        setIsLoading(true);
        try {
            // Buscar certificado por código
            const response = await certificatesAPI.getCertificates({ search: params.code as string });
            const found = response.results.find((c: Certificate) => c.certificate_code === params.code);

            if (found) {
                setCertificate(found);
            } else {
                setError('Certificado no encontrado');
            }
        } catch (error) {
            setError('Error al cargar el certificado');
        } finally {
            setIsLoading(false);
        }
    };

    const handleDownload = async () => {
        if (certificate) {
            try {
                await certificatesAPI.downloadCertificate(certificate.id);
                toast.success('Certificado descargado');
            } catch (error) {
                toast.error('Error al descargar el certificado');
            }
        }
    };

    const handlePrint = () => {
        window.print();
    };

    const handleShare = () => {
        if (navigator.share && certificate) {
            navigator.share({
                title: 'Certificado SEDIMCORP',
                text: `Certificado de ${certificate.course_name}`,
                url: window.location.href,
            }).catch(console.error);
        } else {
            navigator.clipboard.writeText(window.location.href);
            toast.success('Enlace copiado al portapapeles');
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

    if (error || !certificate) {
        return (
            <>
                <Navbar />
                <div className="min-h-screen container-custom py-12">
                    <Button
                        variant="ghost"
                        onClick={() => router.push('/')}
                        leftIcon={<ArrowLeft className="w-4 h-4" />}
                    >
                        Volver al inicio
                    </Button>
                    <Alert variant="error" className="mt-4">
                        {error || 'Certificado no encontrado'}
                    </Alert>
                </div>
                <Footer />
            </>
        );
    }

    return (
        <>
            <Navbar />
            <main className="min-h-screen bg-gray-50 py-8">
                <div className="container-custom">
                    <div className="mb-6">
                        <Button
                            variant="ghost"
                            onClick={() => router.push('/')}
                            leftIcon={<ArrowLeft className="w-4 h-4" />}
                        >
                            Volver al inicio
                        </Button>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        <div className="lg:col-span-2">
                            <CertificatePreview
                                certificate={certificate}
                                onDownload={handleDownload}
                                onPrint={handlePrint}
                                onShare={handleShare}
                            />
                        </div>
                        <div>
                            <CertificateQR
                                validationUrl={certificate.validation_url}
                                certificateCode={certificate.certificate_code}
                                onDownload={() => {
                                    toast.success('QR descargado');
                                }}
                            />
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
