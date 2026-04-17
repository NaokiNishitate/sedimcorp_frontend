'use client';

import React, { useRef, useState, useEffect } from 'react';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { Camera, X, AlertCircle } from 'lucide-react';

interface QRScannerProps {
    onScan: (data: string) => void;
    onClose: () => void;
    isOpen?: boolean;
}

export const QRScanner: React.FC<QRScannerProps> = ({
    onScan,
    onClose,
    isOpen = false,
}) => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [error, setError] = useState<string | null>(null);
    const [isScanning, setIsScanning] = useState(false);
    const [hasCamera, setHasCamera] = useState(true);

    useEffect(() => {
        if (isOpen && hasCamera) {
            startCamera();
        }
        return () => {
            stopCamera();
        };
    }, [isOpen, hasCamera]);

    const startCamera = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
            if (videoRef.current) {
                videoRef.current.srcObject = stream;
                videoRef.current.play();
                setIsScanning(true);
                scanQRCode();
            }
        } catch (err) {
            console.error('Error accessing camera:', err);
            setError('No se pudo acceder a la cámara. Verifica los permisos.');
            setHasCamera(false);
        }
    };

    const stopCamera = () => {
        if (videoRef.current && videoRef.current.srcObject) {
            const stream = videoRef.current.srcObject as MediaStream;
            stream.getTracks().forEach(track => track.stop());
            videoRef.current.srcObject = null;
        }
        setIsScanning(false);
    };

    const scanQRCode = () => {
        if (!videoRef.current || !canvasRef.current || !isScanning) return;

        const video = videoRef.current;
        const canvas = canvasRef.current;
        const context = canvas.getContext('2d');

        if (video.readyState === video.HAVE_ENOUGH_DATA) {
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            context?.drawImage(video, 0, 0, canvas.width, canvas.height);

            const imageData = context?.getImageData(0, 0, canvas.width, canvas.height);
            if (imageData) {
                // Simulación de escaneo QR - en producción usar librería como jsQR
                // Por ahora simulamos un timeout para demostración
                setTimeout(() => {
                    if (isScanning) {
                        // Simular escaneo exitoso
                        const mockData = prompt('Ingrese el código QR (simulación):');
                        if (mockData) {
                            onScan(mockData);
                            stopCamera();
                            onClose();
                        }
                    }
                }, 1000);
            }
        }

        requestAnimationFrame(scanQRCode);
    };

    if (!isOpen) return null;

    if (!hasCamera) {
        return (
            <div className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center p-4">
                <Card className="max-w-md w-full">
                    <CardContent className="p-6 text-center">
                        <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                            Cámara no disponible
                        </h3>
                        <p className="text-gray-600 mb-4">{error || 'No se pudo acceder a la cámara'}</p>
                        <Button variant="primary" onClick={onClose}>
                            Cerrar
                        </Button>
                    </CardContent>
                </Card>
            </div>
        );
    }

    return (
        <div className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center">
            <div className="relative w-full max-w-md">
                {/* Marco de escaneo */}
                <div className="relative aspect-square bg-black rounded-lg overflow-hidden">
                    <video
                        ref={videoRef}
                        className="absolute inset-0 w-full h-full object-cover"
                        playsInline
                    />
                    <canvas ref={canvasRef} className="hidden" />

                    {/* Overlay de guía */}
                    <div className="absolute inset-0 border-2 border-primary-500 m-8 rounded-lg shadow-glow">
                        <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-primary-500"></div>
                        <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-primary-500"></div>
                        <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-primary-500"></div>
                        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-primary-500"></div>
                    </div>
                </div>

                {/* Controles */}
                <div className="mt-4 flex justify-center">
                    <Button
                        variant="outline"
                        onClick={() => {
                            stopCamera();
                            onClose();
                        }}
                        leftIcon={<X className="w-4 h-4" />}
                    >
                        Cancelar
                    </Button>
                </div>

                <p className="text-center text-white text-sm mt-4">
                    Coloca el código QR dentro del marco
                </p>
            </div>
        </div>
    );
};

QRScanner.displayName = 'QRScanner';
