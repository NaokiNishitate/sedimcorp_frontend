/**
 * Servicio de pagos
 * Maneja la lógica de procesamiento de pagos con Yape, Plin e Izipay
 */

import { paymentsAPI } from '@/services/api/payments.api';
import { Payment, PaymentMethod, PaymentCreateRequest } from '@/types';

interface CardData {
    card_number: string;
    card_holder: string;
    expiry_month: string;
    expiry_year: string;
    cvv: string;
}

class PaymentService {
    /**
     * Obtiene todos los métodos de pago disponibles
     */
    async getPaymentMethods(): Promise<PaymentMethod[]> {
        return await paymentsAPI.getPaymentMethods();
    }

    /**
     * Obtiene los pagos del usuario
     */
    async getUserPayments(page: number = 1, pageSize: number = 10): Promise<{
        payments: Payment[];
        total: number;
        totalPages: number;
    }> {
        const response = await paymentsAPI.getPayments({ page, page_size: pageSize });

        return {
            payments: response.results,
            total: response.count,
            totalPages: Math.ceil(response.count / pageSize),
        };
    }

    /**
     * Obtiene un pago por ID
     */
    async getPaymentById(id: string): Promise<Payment | null> {
        try {
            return await paymentsAPI.getPaymentById(id);
        } catch (error) {
            console.error('Error getting payment:', error);
            return null;
        }
    }

    /**
     * Crea un pago con Yape
     */
    async createYapePayment(
        enrollmentId: string,
        amount: number,
        phoneNumber: string,
        operationCode: string
    ): Promise<Payment> {
        return await paymentsAPI.createPayment({
            enrollment_id: enrollmentId,
            payment_method_code: 'YAPE',
            amount,
            phone_number: phoneNumber,
            operation_code: operationCode,
        });
    }

    /**
     * Crea un pago con Plin
     */
    async createPlinPayment(
        enrollmentId: string,
        amount: number,
        phoneNumber: string,
        operationCode: string
    ): Promise<Payment> {
        return await paymentsAPI.createPayment({
            enrollment_id: enrollmentId,
            payment_method_code: 'PLIN',
            amount,
            phone_number: phoneNumber,
            operation_code: operationCode,
        });
    }

    /**
     * Crea un pago con Izipay (tarjeta)
     */
    async createIzipayPayment(
        enrollmentId: string,
        amount: number,
        cardData: CardData
    ): Promise<Payment> {
        // Primero crear el pago
        const payment = await paymentsAPI.createPayment({
            enrollment_id: enrollmentId,
            payment_method_code: 'IZIPAY',
            amount,
        });

        // Luego procesar con Izipay
        return await paymentsAPI.processIzipayPayment(payment.id, cardData);
    }

    /**
     * Crea un pago por transferencia bancaria
     */
    async createTransferPayment(
        enrollmentId: string,
        amount: number,
        bankName: string,
        accountNumber: string,
        voucherFile?: File
    ): Promise<Payment> {
        return await paymentsAPI.createPayment({
            enrollment_id: enrollmentId,
            payment_method_code: 'TRANSFER',
            amount,
            bank_name: bankName,
            account_number: accountNumber,
            voucher_file: voucherFile,
        });
    }

    /**
     * Confirma un pago (para métodos manuales)
     */
    async confirmPayment(paymentId: string): Promise<void> {
        await paymentsAPI.confirmPayment(paymentId);
    }

    /**
     * Cancela un pago pendiente
     */
    async cancelPayment(paymentId: string): Promise<void> {
        await paymentsAPI.cancelPayment(paymentId);
    }

    /**
     * Verifica el estado de un pago
     */
    async checkPaymentStatus(paymentId: string): Promise<Payment['status']> {
        const payment = await this.getPaymentById(paymentId);
        return payment?.status || 'PENDING';
    }

    /**
     * Valida los datos de una tarjeta (formato básico)
     */
    validateCardData(cardData: CardData): { valid: boolean; errors: Record<string, string> } {
        const errors: Record<string, string> = {};

        // Validar número de tarjeta (16 dígitos)
        const cardNumberClean = cardData.card_number.replace(/\s/g, '');
        if (!/^\d{16}$/.test(cardNumberClean)) {
            errors.card_number = 'Número de tarjeta inválido (16 dígitos)';
        }

        // Validar nombre del titular
        if (!cardData.card_holder.trim() || cardData.card_holder.length < 3) {
            errors.card_holder = 'Nombre del titular inválido';
        }

        // Validar mes de expiración (01-12)
        const month = parseInt(cardData.expiry_month);
        if (isNaN(month) || month < 1 || month > 12) {
            errors.expiry_month = 'Mes inválido (01-12)';
        }

        // Validar año de expiración
        const year = parseInt(cardData.expiry_year);
        const currentYear = new Date().getFullYear() % 100;
        if (isNaN(year) || year < currentYear || year > currentYear + 10) {
            errors.expiry_year = 'Año inválido';
        }

        // Validar CVV (3-4 dígitos)
        if (!/^\d{3,4}$/.test(cardData.cvv)) {
            errors.cvv = 'CVV inválido (3-4 dígitos)';
        }

        return {
            valid: Object.keys(errors).length === 0,
            errors,
        };
    }

    /**
     * Valida número de teléfono para Yape/Plin
     */
    validatePhoneNumber(phone: string): boolean {
        return /^9\d{8}$/.test(phone);
    }

    /**
     * Obtiene el monto con comisión aplicada
     */
    calculateAmountWithCommission(amount: number, method: PaymentMethod): number {
        const commissionAmount = amount * (method.commission_percentage / 100);
        return amount + commissionAmount + method.commission_fixed;
    }
}

export const paymentService = new PaymentService();
export default paymentService;
