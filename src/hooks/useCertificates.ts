/**
 * Hook para manejar operaciones con certificados
 */

import { useState, useCallback, useEffect } from 'react';
import { certificatesAPI } from '@/services/api/certificates.api';
import { Certificate, CertificateTemplate, CertificateListFilters } from '@/types';

interface UseCertificatesOptions {
    autoFetch?: boolean;
    filters?: CertificateListFilters;
}

interface PaginationState {
    count: number;
    next: string | null;
    previous: string | null;
    currentPage: number;
    totalPages: number;
}

export const useCertificates = (options: UseCertificatesOptions = {}) => {
    const { autoFetch = true, filters: initialFilters = {} } = options;

    const [certificates, setCertificates] = useState<Certificate[]>([]);
    const [templates, setTemplates] = useState<CertificateTemplate[]>([]);
    const [selectedCertificate, setSelectedCertificate] = useState<Certificate | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [pagination, setPagination] = useState<PaginationState>({
        count: 0,
        next: null,
        previous: null,
        currentPage: 1,
        totalPages: 1,
    });
    const [filters, setFilters] = useState<CertificateListFilters>(initialFilters);

    /**
     * Carga lista de certificados
     */
    const fetchCertificates = useCallback(async (page = 1) => {
        setIsLoading(true);
        setError(null);

        try {
            const response = await certificatesAPI.getCertificates({
                ...filters,
                page,
            });

            setCertificates(response.results);
            setPagination({
                count: response.count,
                next: response.next,
                previous: response.previous,
                currentPage: page,
                totalPages: Math.ceil(response.count / (filters.page_size || 10)),
            });
        } catch (err: any) {
            setError(err.response?.data?.message || 'Error al cargar certificados');
            console.error('Error fetching certificates:', err);
        } finally {
            setIsLoading(false);
        }
    }, [JSON.stringify(filters)]); // Usar stringify para evitar bucles por referencia de objeto

    /**
     * Carga plantillas de certificados
     */
    const fetchTemplates = useCallback(async () => {
        setIsLoading(true);
        try {
            const response = await certificatesAPI.getTemplates();
            setTemplates(response || []);
        } catch (err: any) {
            console.error('Error fetching templates:', err);
        } finally {
            setIsLoading(false);
        }
    }, []);

    /**
     * Genera un certificado
     */
    const generateCertificate = useCallback(async (enrollmentId: string, templateId?: string, customText?: string) => {
        setIsLoading(true);
        setError(null);

        try {
            const response = await certificatesAPI.generateCertificate({
                enrollment_id: enrollmentId,
                template_id: templateId,
                custom_text: customText,
            });
            return response;
        } catch (err: any) {
            setError(err.response?.data?.error || 'Error al generar certificado');
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, []);

    /**
     * Genera certificados por lote
     */
    const generateBatchCertificates = useCallback(async (courseId: string, templateId?: string, enrollmentIds?: string[]) => {
        setIsLoading(true);
        setError(null);

        try {
            const response = await certificatesAPI.generateBatchCertificates({
                course_id: courseId,
                template_id: templateId,
                enrollment_ids: enrollmentIds,
            });
            return response;
        } catch (err: any) {
            setError(err.response?.data?.error || 'Error al generar certificados en lote');
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, []);

    /**
     * Descarga un certificado
     */
    const downloadCertificate = useCallback(async (id: string) => {
        setIsLoading(true);
        try {
            const blob = await certificatesAPI.downloadCertificate(id);

            // Crear URL para descarga
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', `certificado_${id}.pdf`);
            document.body.appendChild(link);
            link.click();
            link.remove();
            window.URL.revokeObjectURL(url);

            return true;
        } catch (err: any) {
            setError(err.response?.data?.error || 'Error al descargar certificado');
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, []);

    /**
     * Valida un certificado
     */
    const validateCertificate = useCallback(async (validationHash?: string, certificateCode?: string, qrData?: string) => {
        setIsLoading(true);
        try {
            const response = await certificatesAPI.validateCertificate({
                validation_hash: validationHash,
                certificate_code: certificateCode,
                qr_data: qrData,
            });
            return response;
        } catch (err: any) {
            console.error('Error validating certificate:', err);
            return { valid: false, message: 'Error al validar certificado' };
        } finally {
            setIsLoading(false);
        }
    }, []);

    /**
     * Actualiza filtros
     */
    const updateFilters = useCallback((newFilters: Partial<CertificateListFilters>) => {
        setFilters(prev => ({ ...prev, ...newFilters }));
    }, []);

    /**
     * Resetea filtros
     */
    const resetFilters = useCallback(() => {
        setFilters(initialFilters);
    }, [initialFilters]);

    // Efectos automáticos
    useEffect(() => {
        if (autoFetch) {
            fetchCertificates();
        }
    }, [autoFetch, fetchCertificates]);

    useEffect(() => {
        if (autoFetch) {
            fetchTemplates();
        }
    }, [autoFetch, fetchTemplates]);

    return {
        certificates,
        templates,
        selectedCertificate,
        isLoading,
        error,
        pagination,
        filters,
        fetchCertificates,
        fetchTemplates,
        generateCertificate,
        generateBatchCertificates,
        downloadCertificate,
        validateCertificate,
        updateFilters,
        resetFilters,
        setSelectedCertificate,
    };
};

export default useCertificates;
