/**
 * API de certificados
 */

import { del, get, patch, post, upload } from './axios.config';
import {
    Certificate,
    CertificateTemplate,
    CertificateListFilters,
    CertificateGenerateRequest,
    CertificateBatchGenerateRequest,
    CertificateValidationRequest,
    CertificateValidationResponse,
    PaginatedResponse,
} from '@/types';

const BASE_URL = '/api/certificates';

/**
 * Obtiene lista de certificados
 */
export const getCertificates = async (
    filters?: CertificateListFilters
): Promise<PaginatedResponse<Certificate>> => {
    return get<PaginatedResponse<Certificate>>(`${BASE_URL}/certificates/`, filters);
};

/**
 * Obtiene detalle de un certificado
 */
export const getCertificateById = async (id: string): Promise<Certificate> => {
    return get<Certificate>(`${BASE_URL}/certificates/${id}/`);
};

/**
 * Obtiene plantillas de certificados
 */
export const getTemplates = async (): Promise<CertificateTemplate[]> => {
    return get<CertificateTemplate[]>(`${BASE_URL}/templates/`);
};

/**
 * Obtiene detalle de una plantilla
 */
export const getTemplateById = async (id: string): Promise<CertificateTemplate> => {
    return get<CertificateTemplate>(`${BASE_URL}/templates/${id}/`);
};

/**
 * Actualiza una plantilla
 */
export const updateTemplate = async (
    id: string,
    data: Partial<CertificateTemplate>
): Promise<CertificateTemplate> => {
    return patch<CertificateTemplate>(`${BASE_URL}/templates/${id}/`, data);
};

/**
 * Crea una nueva plantilla
 */
export const createTemplate = async (data: Partial<CertificateTemplate>): Promise<CertificateTemplate> => {
    return post<CertificateTemplate>(`${BASE_URL}/templates/`, data);
};

/**
 * Elimina una plantilla
 */
export const deleteTemplate = async (id: string): Promise<void> => {
    return del<void>(`${BASE_URL}/templates/${id}/`);
};

/**
 * Duplica una plantilla
 */
export const duplicateTemplate = async (id: string): Promise<CertificateTemplate> => {
    return post<CertificateTemplate>(`${BASE_URL}/templates/${id}/duplicate/`, {});
};

/**
 * Genera un certificado
 */
export const generateCertificate = async (data: CertificateGenerateRequest): Promise<Certificate> => {
    return post<Certificate>(`${BASE_URL}/certificates/generate/`, data);
};

/**
 * Genera certificados por lote
 */
export const generateBatchCertificates = async (
    data: CertificateBatchGenerateRequest
): Promise<{ message: string; results: any }> => {
    return post<{ message: string; results: any }>(`${BASE_URL}/certificates/generate_batch/`, data);
};

/**
 * Descarga un certificado
 */
export const downloadCertificate = async (id: string): Promise<Blob> => {
    const response = await fetch(`${BASE_URL}/certificates/${id}/download/`, {
        headers: {
            Authorization: `Bearer ${localStorage.getItem('access_token')}`,
        },
    });
    return response.blob();
};

/**
 * Valida un certificado
 */
export const validateCertificate = async (
    data: CertificateValidationRequest
): Promise<CertificateValidationResponse> => {
    return post<CertificateValidationResponse>(`/api/validation/verify/`, data);
};

/**
 * Obtiene estadísticas de validación
 */
export const getValidationStats = async (): Promise<any> => {
    return get<any>('/api/validation/stats/');
};

export const certificatesAPI = {
    getCertificates,
    getCertificateById,
    getTemplates,
    getTemplateById,
    updateTemplate,
    createTemplate,
    deleteTemplate,
    duplicateTemplate,
    generateCertificate,
    generateBatchCertificates,
    downloadCertificate,
    validateCertificate,
    getValidationStats,
};
