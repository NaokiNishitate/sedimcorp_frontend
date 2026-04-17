/**
 * Servicio de certificados
 * Maneja la lógica de generación, descarga y validación de certificados
 */

import { certificatesAPI } from '@/services/api/certificates.api';
import { Certificate, CertificateTemplate, CertificateValidationResponse } from '@/types';
import { storageService } from './storage.service';

class CertificateService {
    /**
     * Obtiene todos los certificados del usuario
     */
    async getUserCertificates(page: number = 1, pageSize: number = 10): Promise<{
        certificates: Certificate[];
        total: number;
        totalPages: number;
    }> {
        const response = await certificatesAPI.getCertificates({
            page,
            page_size: pageSize,
        });

        return {
            certificates: response.results,
            total: response.count,
            totalPages: Math.ceil(response.count / pageSize),
        };
    }

    /**
     * Obtiene un certificado por ID
     */
    async getCertificateById(id: string): Promise<Certificate | null> {
        try {
            return await certificatesAPI.getCertificateById(id);
        } catch (error) {
            console.error('Error getting certificate:', error);
            return null;
        }
    }

    /**
     * Obtiene un certificado por código
     */
    async getCertificateByCode(code: string): Promise<Certificate | null> {
        try {
            const response = await certificatesAPI.getCertificates({ search: code });
            const certificate = response.results.find(c => c.certificate_code === code);
            return certificate || null;
        } catch (error) {
            console.error('Error getting certificate by code:', error);
            return null;
        }
    }

    /**
     * Genera un certificado para una inscripción
     */
    async generateCertificate(
        enrollmentId: string,
        templateId?: string,
        customText?: string
    ): Promise<Certificate> {
        return await certificatesAPI.generateCertificate({
            enrollment_id: enrollmentId,
            template_id: templateId,
            custom_text: customText,
        });
    }

    /**
     * Genera certificados en lote para un curso
     */
    async generateBatchCertificates(
        courseId: string,
        templateId?: string,
        enrollmentIds?: string[]
    ): Promise<{ message: string; results: any }> {
        return await certificatesAPI.generateBatchCertificates({
            course_id: courseId,
            template_id: templateId,
            enrollment_ids: enrollmentIds,
        });
    }

    /**
     * Descarga un certificado en PDF
     */
    async downloadCertificate(certificateId: string): Promise<Blob> {
        return await certificatesAPI.downloadCertificate(certificateId);
    }

    /**
     * Valida un certificado
     */
    async validateCertificate(
        validationHash?: string,
        certificateCode?: string,
        qrData?: string
    ): Promise<CertificateValidationResponse> {
        return await certificatesAPI.validateCertificate({
            validation_hash: validationHash,
            certificate_code: certificateCode,
            qr_data: qrData,
        });
    }

    /**
     * Obtiene todas las plantillas de certificados
     */
    async getTemplates(): Promise<CertificateTemplate[]> {
        return await certificatesAPI.getTemplates();
    }

    /**
     * Obtiene una plantilla por ID
     */
    async getTemplateById(id: string): Promise<CertificateTemplate | null> {
        try {
            const templates = await this.getTemplates();
            return templates.find(t => t.id === id) || null;
        } catch (error) {
            console.error('Error getting template:', error);
            return null;
        }
    }

    /**
     * Crea una nueva plantilla
     */
    async createTemplate(data: Partial<CertificateTemplate>): Promise<CertificateTemplate> {
        // Implementar cuando la API esté disponible
        throw new Error('Method not implemented');
    }

    /**
     * Actualiza una plantilla
     */
    async updateTemplate(id: string, data: Partial<CertificateTemplate>): Promise<CertificateTemplate> {
        // Implementar cuando la API esté disponible
        throw new Error('Method not implemented');
    }

    /**
     * Elimina una plantilla
     */
    async deleteTemplate(id: string): Promise<void> {
        // Implementar cuando la API esté disponible
        throw new Error('Method not implemented');
    }

    /**
     * Comparte un certificado por email
     */
    async shareCertificateByEmail(certificateId: string, email: string): Promise<void> {
        // Implementar cuando la API esté disponible
        console.log(`Sharing certificate ${certificateId} to ${email}`);
    }

    /**
     * Verifica si un certificado puede ser generado
     */
    canGenerateCertificate(enrollmentStatus: string, isApproved: boolean): boolean {
        return enrollmentStatus === 'COMPLETED' && isApproved === true;
    }

    /**
     * Genera URL de validación pública
     */
    getPublicValidationUrl(validationHash: string): string {
        return `${process.env.NEXT_PUBLIC_VALIDATION_BASE_URL}?hash=${validationHash}`;
    }

    /**
     * Prepara datos para impresión
     */
    prepareForPrint(certificate: Certificate): void {
        const printWindow = window.open('', '_blank');
        if (!printWindow) return;

        printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Certificado - ${certificate.certificate_code}</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 0; padding: 20px; }
            .certificate { max-width: 800px; margin: 0 auto; }
          </style>
        </head>
        <body>
          <div class="certificate">
            <h1>Certificado de ${certificate.course_name}</h1>
            <p>Otorgado a: ${certificate.participant_name}</p>
            <p>Documento: ${certificate.participant_document}</p>
            <p>Fecha: ${new Date(certificate.issue_date).toLocaleDateString()}</p>
            <p>Código: ${certificate.certificate_code}</p>
          </div>
          <script>window.print();</script>
        </body>
      </html>
    `);
        printWindow.document.close();
    }
}

export const certificateService = new CertificateService();
export default certificateService;
