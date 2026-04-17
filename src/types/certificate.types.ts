/**
 * Tipos relacionados con certificados
 */

import { User } from "./auth.types";
import { Enrollment } from "./course.types";

export interface CertificateTemplate {
    id: string;
    code: string;
    name: string;
    description: string | null;
    template_file: string;
    background_image: string | null;
    orientation: 'PORTRAIT' | 'LANDSCAPE';
    paper_size: 'A4' | 'A5' | 'LETTER' | 'LEGAL';
    margin_top: number;
    margin_bottom: number;
    margin_left: number;
    margin_right: number;
    name_font_size: number;
    name_font_color: string;
    name_position_x: number;
    name_position_y: number;
    course_font_size: number;
    course_position_x: number;
    course_position_y: number;
    date_font_size: number;
    date_position_x: number;
    date_position_y: number;
    qr_size: number;
    qr_position_x: number;
    qr_position_y: number;
    default_text: string;
    is_active: boolean;
    is_default: boolean;
    created_by_name?: string;
}

export interface Certificate {
    id: string;
    certificate_code: string;
    enrollment: Enrollment;
    template: CertificateTemplate;
    pdf_file: string;
    qr_code: string;
    participant_name: string;
    participant_document: string;
    course_name: string;
    course_duration: string;
    issue_date: string;
    completion_date: string;
    custom_text: string | null;
    validation_hash: string;
    validation_url: string;
    status: CertificateStatus;
    generated_by: User;
    generated_at: string;
    downloaded_count: number;
    downloaded_at: string | null;
    validated_at: string | null;
}

export type CertificateStatus =
    | 'PENDING'
    | 'GENERATED'
    | 'SENT'
    | 'DOWNLOADED'
    | 'VALIDATED'
    | 'CANCELLED';

export interface CertificateListFilters {
    search?: string;
    status?: CertificateStatus;
    start_date?: string;
    end_date?: string;
    page?: number;
    page_size?: number;
}

export interface CertificateGenerateRequest {
    enrollment_id: string;
    template_id?: string;
    custom_text?: string;
    send_email?: boolean;
}

export interface CertificateBatchGenerateRequest {
    course_id: string;
    template_id?: string;
    enrollment_ids?: string[];
    send_emails?: boolean;
}

export interface CertificateValidationRequest {
    validation_hash?: string;
    certificate_code?: string;
    qr_data?: string;
}

export interface CertificateValidationResponse {
    valid: boolean;
    message: string;
    validation_id?: string;
    timestamp?: string;
    certificate_data?: {
        code: string;
        participant_name: string;
        participant_document: string;
        course_name: string;
        course_duration: string;
        issue_date: string;
        completion_date: string;
        status: string;
    };
}

export interface CertificateLog {
    id: string;
    certificate: string;
    action: string;
    action_display: string;
    user: User | null;
    username: string;
    ip_address: string;
    timestamp: string;
    metadata: Record<string, any>;
}

export interface CertificateStats {
    total_certificates: number;
    generated_last_month: number;
    validated_count: number;
    downloaded_count: number;
    certificates_by_status: Record<CertificateStatus, number>;
    certificates_by_month: Array<{ month: string; count: number }>;
}
