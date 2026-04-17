/**
 * Servicio de validación de certificados
 * Maneja la lógica de validación y verificación de autenticidad
 */

import { validationAPI } from '@/services/api/validation.api';
import { CertificateValidationResponse } from '@/types';

interface ValidationStats {
    total_attempts: number;
    successful_attempts: number;
    failed_attempts: number;
    success_rate: number;
    last_24h: number;
    last_7d: number;
    last_30d: number;
    top_certificates: Array<{
        certificate__certificate_code: string;
        certificate__participant_name: string;
        certificate__course_name: string;
        count: number;
    }>;
}

interface AccessLog {
    id: string;
    certificate_code: string;
    access_type: 'VIEW' | 'DOWNLOAD' | 'EMAIL' | 'SHARE';
    ip_address: string;
    user_agent: string;
    timestamp: string;
}

class ValidationService {
    /**
     * Valida un certificado por hash o código
     */
    async validateCertificate(
        validationHash?: string,
        certificateCode?: string,
        qrData?: string
    ): Promise<CertificateValidationResponse> {
        return await validationAPI.validateCertificate({
            validation_hash: validationHash,
            certificate_code: certificateCode,
            qr_data: qrData,
        });
    }

    /**
     * Obtiene estadísticas de validación (solo admin)
     */
    async getValidationStats(): Promise<ValidationStats | null> {
        try {
            return await validationAPI.getValidationStats();
        } catch (error) {
            console.error('Error getting validation stats:', error);
            return null;
        }
    }

    /**
     * Obtiene accesos a un certificado
     */
    async getCertificateAccesses(certificateId?: string): Promise<AccessLog[]> {
        try {
            return await validationAPI.getCertificateAccesses(certificateId);
        } catch (error) {
            console.error('Error getting certificate accesses:', error);
            return [];
        }
    }

    /**
     * Registra un intento de validación (cliente-side)
     */
    async recordValidationAttempt(
        validationHash: string,
        wasSuccessful: boolean
    ): Promise<void> {
        // Esta función podría enviar estadísticas a un endpoint
        console.log(`Validation attempt: ${validationHash}, success: ${wasSuccessful}`);
    }

    /**
     * Verifica si un certificado es válido en tiempo real
     */
    async quickValidate(certificateCode: string): Promise<boolean> {
        const result = await this.validateCertificate(undefined, certificateCode);
        return result.valid;
    }

    /**
     * Obtiene el resumen de validación para un certificado
     */
    async getValidationSummary(certificateCode: string): Promise<{
        isValid: boolean;
        validationCount: number;
        lastValidationDate: Date | null;
        downloadCount: number;
    }> {
        const accesses = await this.getCertificateAccesses();
        const certificateAccesses = accesses.filter(a => a.certificate_code === certificateCode);

        const validations = certificateAccesses.filter(a => a.access_type === 'VIEW');
        const downloads = certificateAccesses.filter(a => a.access_type === 'DOWNLOAD');

        const lastValidation = validations.length > 0
            ? new Date(validations[validations.length - 1].timestamp)
            : null;

        const isValid = await this.quickValidate(certificateCode);

        return {
            isValid,
            validationCount: validations.length,
            lastValidationDate: lastValidation,
            downloadCount: downloads.length,
        };
    }

    /**
     * Genera código QR para validación
     */
    generateQRCodeData(validationUrl: string): string {
        return validationUrl;
    }

    /**
     * Parsea datos de código QR escaneado
     */
    parseQRData(qrData: string): { type: 'url' | 'hash' | 'code'; value: string } {
        // Si es una URL, extraer el hash
        if (qrData.startsWith('http')) {
            const url = new URL(qrData);
            const hash = url.searchParams.get('hash') || url.pathname.split('/').pop();
            return { type: 'url', value: hash || qrData };
        }

        // Si es un hash (64 caracteres hexadecimales)
        if (/^[a-f0-9]{64}$/i.test(qrData)) {
            return { type: 'hash', value: qrData };
        }

        // Si es un código de certificado
        if (qrData.startsWith('CERT-')) {
            return { type: 'code', value: qrData };
        }

        return { type: 'code', value: qrData };
    }
}

export const validationService = new ValidationService();
export default validationService;
