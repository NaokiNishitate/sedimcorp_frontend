'use client';

import React from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import QRCode from 'react-qr-code';
import { Download, Copy, Check } from 'lucide-react';
import { copyToClipboard } from '@/utils/helpers';

interface CertificateQRProps {
    validationUrl: string;
    certificateCode: string;
    onDownload?: () => void;
    size?: number;
}

export const CertificateQR: React.FC<CertificateQRProps> = ({
    validationUrl,
    certificateCode,
    onDownload,
    size = 200,
}) => {
    const [copied, setCopied] = React.useState(false);

    const handleCopyUrl = async () => {
        const success = await copyToClipboard(validationUrl);
        if (success) {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    return (
        <Card variant="elevated" className="text-center">
            <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Código de Validación</h3>
                <p className="text-sm text-gray-500 mb-4">
                    Escanea este código QR para validar la autenticidad del certificado
                </p>

                <div className="flex justify-center mb-4">
                    <div className="p-4 bg-white rounded-lg shadow-inner">
                        <QRCode
                            value={validationUrl}
                            size={size}
                            level="H"
                            style={{ height: "auto", maxWidth: "100%", width: "100%" }}
                        />
                    </div>
                </div>

                <div className="space-y-3">
                    <div>
                        <p className="text-xs text-gray-400 mb-1">Código del certificado:</p>
                        <Badge variant="primary" size="md" className="font-mono">
                            {certificateCode}
                        </Badge>
                    </div>

                    <div>
                        <p className="text-xs text-gray-400 mb-1">URL de validación:</p>
                        <div className="flex items-center gap-2">
                            <code className="text-xs bg-gray-100 p-2 rounded flex-1 truncate">
                                {validationUrl}
                            </code>
                            <Button
                                size="sm"
                                variant="outline"
                                onClick={handleCopyUrl}
                                leftIcon={copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                            >
                                {copied ? 'Copiado' : 'Copiar'}
                            </Button>
                        </div>
                    </div>

                    {onDownload && (
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={onDownload}
                            leftIcon={<Download className="w-4 h-4" />}
                            fullWidth
                        >
                            Descargar QR
                        </Button>
                    )}
                </div>
            </div>
        </Card>
    );
};

CertificateQR.displayName = 'CertificateQR';
