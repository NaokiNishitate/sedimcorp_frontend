/**
 * API de pagos
 */

import { get, patch, post, upload } from './axios.config';
import { Payment, PaymentMethod, PaymentCreateRequest, PaymentConfirmResponse, PaginatedResponse } from '@/types';

const BASE_URL = '/api/payments';

/**
 * Obtiene lista de pagos
 */
export const getPayments = async (params?: any): Promise<PaginatedResponse<Payment>> => {
    return get<PaginatedResponse<Payment>>(`${BASE_URL}/payments/`, params);
};

/**
 * Obtiene detalle de un pago
 */
export const getPaymentById = async (id: string): Promise<Payment> => {
    return get<Payment>(`${BASE_URL}/payments/${id}/`);
};

/**
 * Obtiene métodos de pago
 */
export const getPaymentMethods = async (): Promise<PaymentMethod[]> => {
    return get<PaymentMethod[]>(`${BASE_URL}/methods/`);
};

/**
 * Crea un pago
 */
export const createPayment = async (data: PaymentCreateRequest): Promise<Payment> => {
    if (data.voucher_file) {
        const formData = new FormData();
        Object.entries(data).forEach(([key, value]) => {
            if (value !== undefined && value !== null) {
                formData.append(key, value);
            }
        });
        return upload<Payment>(`${BASE_URL}/payments/`, formData);
    }
    return post<Payment>(`${BASE_URL}/payments/`, data);
};

/**
 * Confirma un pago
 */
export const confirmPayment = async (paymentId: string): Promise<PaymentConfirmResponse> => {
    return post<PaymentConfirmResponse>(`${BASE_URL}/payments/${paymentId}/confirm/`);
};

/**
 * Cancela un pago
 */
export const cancelPayment = async (paymentId: string): Promise<{ message: string }> => {
    return post<{ message: string }>(`${BASE_URL}/payments/${paymentId}/cancel/`);
};

/**
 * Procesa pago con Izipay
 */
export const processIzipayPayment = async (paymentId: string, cardData: any): Promise<any> => {
    return post<any>(`${BASE_URL}/payments/${paymentId}/process-izipay/`, cardData);
};

/**
 * Obtiene un método de pago por código
 */
export const getPaymentMethodByCode = async (code: string): Promise<PaymentMethod> => {
    return get<PaymentMethod>(`${BASE_URL}/methods/${code}/`);
};

/**
 * Actualiza un método de pago
 */
export const updatePaymentMethod = async (code: string, data: Partial<PaymentMethod>): Promise<PaymentMethod> => {
    return patch<PaymentMethod>(`${BASE_URL}/methods/${code}/`, data);
};

export const paymentsAPI = {
    getPayments,
    getPaymentById,
    getPaymentMethods,
    getPaymentMethodByCode,
    updatePaymentMethod,
    createPayment,
    confirmPayment,
    cancelPayment,
    processIzipayPayment,
};
