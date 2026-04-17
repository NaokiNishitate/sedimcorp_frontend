'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useCertificates } from '@/hooks/useCertificates';
import { CertificatePreview } from '@/components/certificates/CertificatePreview';
import { CertificateQR } from '@/components/certificates/CertificateQR';
import { Spinner } from '@/components/ui/Spinner';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';

export default function CertificateDetailPage() {
    const params = useParams();
    const router = useRouter();
    const { certificates, downloadCertificate, isLoading } = useCertificates({ autoFetch: true });
    const [certificate, setCertificate] = useState<any>(null);

    useEffect(() => {
        if (certificates.length > 0 && params.code) {
            const found = certificates.find(c => c.certificate_code === params.code);
            setCertificate(found);
        }
    }, [certificates, params.code]);

    const handleDownload = async () => {
        if (certificate) {
            try {
                await downloadCertificate(certificate.id);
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
            <div className="flex justify-center items-center py-12">
                <Spinner size="lg" />
            </div>
        );
    }

    if (!certificate) {
        return (
            <div className="space-y-4">
                <Button
                    variant="ghost"
                    onClick={() => router.back()}
                    leftIcon={<ArrowLeft className="w-4 h-4" />}
                >
                    Volver
                </Button>
                <Alert variant="error">
                    Certificado no encontrado
                </Alert>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <Button
                variant="ghost"
                onClick={() => router.back()}
                leftIcon={<ArrowLeft className="w-4 h-4" />}
            >
                Volver a mis certificados
            </Button>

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
                            // Lógica para descargar QR
                            toast.success('QR descargado');
                        }}
                    />
                </div>
            </div>
        </div>
    );
}
