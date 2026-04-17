'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Alert } from '@/components/ui/Alert';
import { PaymentMethod } from '@/types';
import { Smartphone, CreditCard, Building, Upload, AlertCircle, CheckCircle } from 'lucide-react';

const yapeSchema = z.object({
    phone_number: z.string().regex(/^9\d{8}$/, 'Número de celular inválido'),
    operation_code: z.string().min(1, 'Código de operación requerido'),
});

const izipaySchema = z.object({
    card_number: z.string().regex(/^\d{16}$/, 'Número de tarjeta inválido'),
    card_holder: z.string().min(1, 'Nombre del titular requerido'),
    expiry_month: z.string().regex(/^(0[1-9]|1[0-2])$/, 'Mes inválido'),
    expiry_year: z.string().regex(/^\d{2}$/, 'Año inválido'),
    cvv: z.string().regex(/^\d{3,4}$/, 'CVV inválido'),
});

const transferSchema = z.object({
    bank_name: z.string().min(1, 'Banco requerido'),
    account_number: z.string().min(1, 'Número de cuenta requerido'),
    voucher_file: z.any().optional(),
});

type PaymentFormData = {
    payment_method_code: string;
    phone_number?: string;
    operation_code?: string;
    card_number?: string;
    card_holder?: string;
    expiry_month?: string;
    expiry_year?: string;
    cvv?: string;
    bank_name?: string;
    account_number?: string;
    voucher_file?: File;
};

interface PaymentFormProps {
    paymentMethods: PaymentMethod[];
    amount: number;
    onSubmit: (data: PaymentFormData) => Promise<void>;
    isLoading?: boolean;
    error?: string | null;
}

export const PaymentForm: React.FC<PaymentFormProps> = ({
    paymentMethods,
    amount,
    onSubmit,
    isLoading = false,
    error,
}) => {
    const [selectedMethod, setSelectedMethod] = useState<string>('');
    const [success, setSuccess] = useState(false);
    const [voucherFileName, setVoucherFileName] = useState('');

    const {
        register,
        handleSubmit,
        formState: { errors },
        setValue,
    } = useForm<PaymentFormData>();

    const handleMethodSelect = (methodCode: string) => {
        setSelectedMethod(methodCode);
        setValue('payment_method_code', methodCode);
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setValue('voucher_file', file);
            setVoucherFileName(file.name);
        }
    };

    const handleFormSubmit = async (data: PaymentFormData) => {
        await onSubmit(data);
        setSuccess(true);
        setTimeout(() => setSuccess(false), 3000);
    };

    const getMethodIcon = (code: string) => {
        switch (code) {
            case 'YAPE':
            case 'PLIN':
                return <Smartphone className="w-6 h-6" />;
            case 'IZIPAY':
                return <CreditCard className="w-6 h-6" />;
            case 'TRANSFER':
                return <Building className="w-6 h-6" />;
            default:
                return <CreditCard className="w-6 h-6" />;
        }
    };

    if (success) {
        return (
            <div className="text-center py-8">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">¡Pago registrado!</h3>
                <p className="text-gray-600">
                    Tu pago ha sido registrado. Recibirás un correo de confirmación.
                </p>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
            {error && (
                <Alert variant="error">
                    <AlertCircle className="w-4 h-4" />
                    <span>{error}</span>
                </Alert>
            )}

            {/* Métodos de pago */}
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                    Selecciona un método de pago
                </label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {paymentMethods.map((method) => (
                        <button
                            key={method.code}
                            type="button"
                            onClick={() => handleMethodSelect(method.code)}
                            className={`p-4 border-2 rounded-lg text-center transition-all ${selectedMethod === method.code
                                    ? 'border-primary-500 bg-primary-50'
                                    : 'border-gray-200 hover:border-primary-300'
                                }`}
                        >
                            <div className="flex justify-center mb-2">
                                {getMethodIcon(method.code)}
                            </div>
                            <span className="text-sm font-medium">{method.name}</span>
                        </button>
                    ))}
                </div>
            </div>

            <input type="hidden" {...register('payment_method_code')} />

            {/* Formulario según método seleccionado */}
            {selectedMethod === 'YAPE' && (
                <div className="bg-gray-50 p-4 rounded-lg space-y-4">
                    <h3 className="font-semibold text-gray-900">Datos de Yape</h3>
                    <Input
                        label="Número de celular"
                        placeholder="987654321"
                        error={errors.phone_number?.message}
                        {...register('phone_number')}
                    />
                    <Input
                        label="Código de operación"
                        placeholder="Código de la transacción"
                        error={errors.operation_code?.message}
                        {...register('operation_code')}
                    />
                    <div className="bg-blue-50 p-3 rounded-lg">
                        <p className="text-sm text-blue-700">
                            <strong>Yapea al número:</strong> 999 999 999
                        </p>
                        <p className="text-sm text-blue-700 mt-1">
                            <strong>Monto a pagar:</strong> S/ {amount.toFixed(2)}
                        </p>
                    </div>
                </div>
            )}

            {selectedMethod === 'PLIN' && (
                <div className="bg-gray-50 p-4 rounded-lg space-y-4">
                    <h3 className="font-semibold text-gray-900">Datos de Plin</h3>
                    <Input
                        label="Número de celular"
                        placeholder="987654321"
                        error={errors.phone_number?.message}
                        {...register('phone_number')}
                    />
                    <Input
                        label="Código de operación"
                        placeholder="Código de la transacción"
                        error={errors.operation_code?.message}
                        {...register('operation_code')}
                    />
                    <div className="bg-blue-50 p-3 rounded-lg">
                        <p className="text-sm text-blue-700">
                            <strong>Plinea al número:</strong> 999 999 999
                        </p>
                        <p className="text-sm text-blue-700 mt-1">
                            <strong>Monto a pagar:</strong> S/ {amount.toFixed(2)}
                        </p>
                    </div>
                </div>
            )}

            {selectedMethod === 'IZIPAY' && (
                <div className="bg-gray-50 p-4 rounded-lg space-y-4">
                    <h3 className="font-semibold text-gray-900">Datos de la tarjeta</h3>
                    <Input
                        label="Número de tarjeta"
                        placeholder="**** **** **** ****"
                        error={errors.card_number?.message}
                        {...register('card_number')}
                    />
                    <Input
                        label="Nombre del titular"
                        placeholder="Como aparece en la tarjeta"
                        error={errors.card_holder?.message}
                        {...register('card_holder')}
                    />
                    <div className="grid grid-cols-3 gap-4">
                        <Input
                            label="Mes"
                            placeholder="MM"
                            error={errors.expiry_month?.message}
                            {...register('expiry_month')}
                        />
                        <Input
                            label="Año"
                            placeholder="YY"
                            error={errors.expiry_year?.message}
                            {...register('expiry_year')}
                        />
                        <Input
                            label="CVV"
                            type="password"
                            placeholder="***"
                            error={errors.cvv?.message}
                            {...register('cvv')}
                        />
                    </div>
                </div>
            )}

            {selectedMethod === 'TRANSFER' && (
                <div className="bg-gray-50 p-4 rounded-lg space-y-4">
                    <h3 className="font-semibold text-gray-900">Transferencia Bancaria</h3>
                    <div className="bg-blue-50 p-3 rounded-lg mb-4">
                        <p className="text-sm font-medium text-blue-800 mb-2">Datos bancarios:</p>
                        <p className="text-sm text-blue-700">Banco: BCP</p>
                        <p className="text-sm text-blue-700">Cuenta: 193-12345678-0-00</p>
                        <p className="text-sm text-blue-700">CCI: 002-193-123456780000-00</p>
                        <p className="text-sm text-blue-700">Titular: SEDIMCORP EIRL</p>
                    </div>
                    <Input
                        label="Banco"
                        placeholder="BCP, Interbank, etc."
                        error={errors.bank_name?.message}
                        {...register('bank_name')}
                    />
                    <Input
                        label="Número de cuenta"
                        placeholder="Número de cuenta desde donde transfieres"
                        error={errors.account_number?.message}
                        {...register('account_number')}
                    />
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Comprobante de pago
                        </label>
                        <div className="flex items-center gap-2">
                            <label className="flex-1 cursor-pointer">
                                <div className="border-2 border-dashed border-gray-300 rounded-lg p-3 text-center hover:border-primary-400 transition-colors">
                                    <Upload className="w-6 h-6 mx-auto mb-1 text-gray-400" />
                                    <span className="text-sm text-gray-500">
                                        {voucherFileName || 'Subir comprobante (JPG, PNG, PDF)'}
                                    </span>
                                </div>
                                <input
                                    type="file"
                                    accept="image/*,application/pdf"
                                    className="hidden"
                                    onChange={handleFileChange}
                                />
                            </label>
                        </div>
                    </div>
                </div>
            )}

            {selectedMethod && (
                <Button type="submit" variant="primary" fullWidth isLoading={isLoading}>
                    Pagar S/ {amount.toFixed(2)}
                </Button>
            )}
        </form>
    );
};

PaymentForm.displayName = 'PaymentForm';
