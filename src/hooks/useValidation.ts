/**
 * Hook para manejar validación de certificados
 */

import { useState, useCallback } from 'react';
import { validationAPI } from '@/services/api/validation.api';
import { CertificateValidationResponse } from '@/types';

export const useValidation = () => {
    const [isValidating, setIsValidating] = useState(false);
    const [validationResult, setValidationResult] = useState<CertificateValidationResponse | null>(null);
    const [error, setError] = useState<string | null>(null);
    
    /**
     * Valida un certificado
     */
    const validateCertificate = useCallback(async (validationHash?: string, certificateCode?: string, qrData?: string) => {
        setIsValidating(true);
        setError(null);

        try {
            const response = await validationAPI.validateCertificate({
                validation_hash: validationHash,
                certificate_code: certificateCode,
                qr_data: qrData,
            });

            setValidationResult(response);
            return response;
        } catch (err: any) {
            const message = err.response?.data?.message || 'Error al validar certificado';
            setError(message);
            setValidationResult({ valid: false, message });
            return { valid: false, message };
        } finally {
            setIsValidating(false);
        }
    }, []);

    /**
     * Resetea el resultado de validación
     */
    const resetValidation = useCallback(() => {
        setValidationResult(null);
        setError(null);
    }, []);

    return {
        isValidating,
        validationResult,
        error,
        validateCertificate,
        resetValidation,
    };
};

export default useValidation;
