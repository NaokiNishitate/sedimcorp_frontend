'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import { Alert } from '@/components/ui/Alert';
import { CreditCard, Smartphone, Building, AlertCircle, CheckCircle } from 'lucide-react';

interface EnrollmentButtonProps {
    isEnrollmentOpen: boolean;
    availableSlots: number;
    onEnroll: () => void;
    isLoading?: boolean;
}

export const EnrollmentButton: React.FC<EnrollmentButtonProps> = ({
    isEnrollmentOpen,
    availableSlots,
    onEnroll,
    isLoading = false,
}) => {
    const [showModal, setShowModal] = useState(false);
    const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);

    const paymentMethods = [
        { value: 'YAPE', label: 'Yape', icon: Smartphone },
        { value: 'PLIN', label: 'Plin', icon: Smartphone },
        { value: 'IZIPAY', label: 'Tarjeta (Izipay)', icon: CreditCard },
        { value: 'TRANSFER', label: 'Transferencia bancaria', icon: Building },
    ];

    const handleEnroll = () => {
        if (!selectedPaymentMethod) {
            setError('Seleccione un método de pago');
            return;
        }
        setError(null);
        onEnroll();
        setSuccess(true);
        setTimeout(() => {
            setShowModal(false);
            setSuccess(false);
            setSelectedPaymentMethod('');
        }, 2000);
    };

    if (!isEnrollmentOpen) {
        return (
            <Button variant="outline" disabled fullWidth>
                Inscripciones cerradas
            </Button>
        );
    }

    return (
        <>
            <Button
                variant="primary"
                onClick={() => setShowModal(true)}
                fullWidth
                disabled={availableSlots === 0}
            >
                Inscribirme ahora
            </Button>

            <Modal
                isOpen={showModal}
                onClose={() => setShowModal(false)}
                title="Confirmar inscripción"
                size="md"
                footer={
                    <div className="flex justify-end gap-3">
                        <Button variant="outline" onClick={() => setShowModal(false)}>
                            Cancelar
                        </Button>
                        <Button
                            variant="primary"
                            onClick={handleEnroll}
                            isLoading={isLoading}
                        >
                            Confirmar inscripción
                        </Button>
                    </div>
                }
            >
                {success ? (
                    <div className="text-center py-6">
                        <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">¡Inscripción exitosa!</h3>
                        <p className="text-gray-600">
                            Te hemos enviado un correo con los detalles del curso.
                        </p>
                    </div>
                ) : (
                    <div className="space-y-6">
                        <div className="bg-blue-50 p-4 rounded-lg">
                            <p className="text-sm text-blue-700">
                                Cupos disponibles: <strong>{availableSlots}</strong>
                            </p>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Método de pago
                            </label>
                            <div className="grid grid-cols-2 gap-3">
                                {paymentMethods.map((method) => {
                                    const Icon = method.icon;
                                    return (
                                        <button
                                            key={method.value}
                                            onClick={() => setSelectedPaymentMethod(method.value)}
                                            className={`p-4 border-2 rounded-lg text-center transition-all ${selectedPaymentMethod === method.value
                                                    ? 'border-primary-500 bg-primary-50'
                                                    : 'border-gray-200 hover:border-primary-300'
                                                }`}
                                        >
                                            <Icon className="w-6 h-6 mx-auto mb-2 text-gray-600" />
                                            <span className="text-sm font-medium">{method.label}</span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {error && (
                            <Alert variant="error">
                                <AlertCircle className="w-4 h-4" />
                                <span>{error}</span>
                            </Alert>
                        )}

                        <div className="text-sm text-gray-500">
                            <p>Al confirmar la inscripción, aceptas nuestros términos y condiciones.</p>
                        </div>
                    </div>
                )}
            </Modal>
        </>
    );
};

EnrollmentButton.displayName = 'EnrollmentButton';
