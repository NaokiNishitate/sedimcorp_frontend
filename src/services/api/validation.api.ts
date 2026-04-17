/**
 * API de validación de certificados
 */

import { get, post } from './axios.config';
import { CertificateValidationRequest, CertificateValidationResponse } from '@/types';

const BASE_URL = '/api/validation';

/**
 * Valida un certificado
 */
export const validateCertificate = async (
    data: CertificateValidationRequest
): Promise<CertificateValidationResponse> => {
    return post<CertificateValidationResponse>(`${BASE_URL}/verify/`, data);
};

/**
 * Obtiene estadísticas de validación
 */
export const getValidationStats = async (): Promise<any> => {
    return get<any>(`${BASE_URL}/stats/`);
};

/**
 * Obtiene accesos a certificados
 */
export const getCertificateAccesses = async (certificateId?: string): Promise<any[]> => {
    const params = certificateId ? { certificate_id: certificateId } : {};
    return get<any[]>(`${BASE_URL}/accesses/`, params);
};

export const validationAPI = {
    validateCertificate,
    getValidationStats,
    getCertificateAccesses,
};
