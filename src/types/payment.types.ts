/**
 * Tipos relacionados con pagos
 */

import { User } from "./auth.types";
import { Enrollment } from "./course.types";

export interface PaymentMethod {
    id: string;
    code: 'YAPE' | 'PLIN' | 'IZIPAY' | 'TRANSFER' | 'CASH';
    name: string;
    description: string | null;
    icon: string | null;
    min_amount: number;
    max_amount: number | null;
    commission_percentage: number;
    commission_fixed: number;
    is_active: boolean;
    order: number;
    config: Record<string, any>;
}

export interface Payment {
    id: string;
    payment_code: string;
    enrollment: Enrollment;
    user: User;
    payment_method: PaymentMethod;
    amount: number;
    commission: number;
    net_amount: number;
    status: PaymentStatus;
    transaction_id: string | null;
    transaction_date: string | null;
    authorization_code: string | null;
    phone_number: string | null;
    operation_code: string | null;
    bank_name: string | null;
    account_number: string | null;
    voucher_file: string | null;
    created_at: string;
    confirmed_at: string | null;
}

export type PaymentStatus =
    | 'PENDING'
    | 'PROCESSING'
    | 'COMPLETED'
    | 'FAILED'
    | 'REFUNDED'
    | 'CANCELLED';

export interface PaymentCreateRequest {
    enrollment_id: string;
    payment_method_code: string;
    amount: number;
    phone_number?: string;
    operation_code?: string;
    bank_name?: string;
    account_number?: string;
    voucher_file?: File;
}

export interface PaymentConfirmResponse {
    confirmed: boolean;
    message: string;
}

export interface PaymentTransaction {
    id: string;
    payment: string;
    gateway: string;
    transaction_type: string;
    gateway_transaction_id: string;
    status: string;
    status_code: string | null;
    status_message: string | null;
    request_data: Record<string, any>;
    response_data: Record<string, any>;
    ip_address: string;
    created_at: string;
}

export interface Refund {
    id: string;
    refund_code: string;
    payment: Payment;
    payment_code: string;
    amount: number;
    reason: string;
    reason_text: string | null;
    status: 'PENDING' | 'PROCESSED' | 'FAILED';
    refund_date: string;
    created_at: string;
}

export interface RefundRequest {
    payment_id: string;
    amount: number;
    reason: string;
    reason_text?: string;
}

export interface PaymentStats {
    total_payments: number;
    total_amount: number;
    pending_payments: number;
    completed_payments: number;
    failed_payments: number;
    refunded_payments: number;
    revenue_by_month: Array<{ month: string; amount: number }>;
    payments_by_method: Array<{ method: string; count: number; amount: number }>;
}
