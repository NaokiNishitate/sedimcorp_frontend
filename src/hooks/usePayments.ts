/**
 * Hook para manejar operaciones con pagos
 */

import { useState, useCallback, useEffect } from 'react';
import { paymentsAPI } from '@/services/api/payments.api';
import { Payment, PaymentMethod, PaymentCreateRequest } from '@/types';

interface UsePaymentsOptions {
    autoFetch?: boolean;
}

interface PaginationState {
    count: number;
    next: string | null;
    previous: string | null;
    currentPage: number;
    totalPages: number;
}

export const usePayments = (options: UsePaymentsOptions = {}) => {
    const { autoFetch = true } = options;

    const [payments, setPayments] = useState<Payment[]>([]);
    const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([]);
    const [selectedPayment, setSelectedPayment] = useState<Payment | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [pagination, setPagination] = useState<PaginationState>({
        count: 0,
        next: null,
        previous: null,
        currentPage: 1,
        totalPages: 1,
    });

    /**
     * Carga lista de pagos
     */
    const fetchPayments = useCallback(async (page = 1) => {
        setIsLoading(true);
        setError(null);

        try {
            const response = await paymentsAPI.getPayments({ page });

            setPayments(response.results);
            setPagination({
                count: response.count,
                next: response.next,
                previous: response.previous,
                currentPage: page,
                totalPages: Math.ceil(response.count / 10),
            });
        } catch (err: any) {
            setError(err.response?.data?.message || 'Error al cargar pagos');
            console.error('Error fetching payments:', err);
        } finally {
            setIsLoading(false);
        }
    }, []);

    /**
     * Carga métodos de pago
     */
    const fetchPaymentMethods = useCallback(async () => {
        setIsLoading(true);
        try {
            const response = await paymentsAPI.getPaymentMethods();
            setPaymentMethods(response);
        } catch (err: any) {
            console.error('Error fetching payment methods:', err);
        } finally {
            setIsLoading(false);
        }
    }, []);

    /**
     * Crea un pago
     */
    const createPayment = useCallback(async (paymentData: PaymentCreateRequest) => {
        setIsLoading(true);
        setError(null);

        try {
            const response = await paymentsAPI.createPayment(paymentData);
            return response;
        } catch (err: any) {
            setError(err.response?.data?.error || 'Error al crear pago');
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, []);

    /**
     * Confirma un pago
     */
    const confirmPayment = useCallback(async (paymentId: string) => {
        setIsLoading(true);
        try {
            const response = await paymentsAPI.confirmPayment(paymentId);
            return response;
        } catch (err: any) {
            console.error('Error confirming payment:', err);
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, []);

    /**
     * Cancela un pago
     */
    const cancelPayment = useCallback(async (paymentId: string) => {
        setIsLoading(true);
        try {
            const response = await paymentsAPI.cancelPayment(paymentId);
            return response;
        } catch (err: any) {
            console.error('Error cancelling payment:', err);
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, []);

    /**
     * Procesa pago con Izipay
     */
    const processIzipayPayment = useCallback(async (paymentId: string, cardData: any) => {
        setIsLoading(true);
        try {
            // Lógica específica para Izipay
            const response = await paymentsAPI.processIzipayPayment(paymentId, cardData);
            return response;
        } catch (err: any) {
            console.error('Error processing Izipay payment:', err);
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, []);

    // Efectos automáticos
    useEffect(() => {
        if (autoFetch) {
            fetchPayments();
        }
    }, [autoFetch, fetchPayments]);

    useEffect(() => {
        if (autoFetch) {
            fetchPaymentMethods();
        }
    }, [autoFetch, fetchPaymentMethods]);

    return {
        payments,
        paymentMethods,
        selectedPayment,
        isLoading,
        error,
        pagination,
        fetchPayments,
        fetchPaymentMethods,
        createPayment,
        confirmPayment,
        cancelPayment,
        processIzipayPayment,
        setSelectedPayment,
    };
};

export default usePayments;
