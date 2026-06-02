'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Alert } from '@/components/ui/Alert';
import { CreditCard, Smartphone, Building, AlertCircle, CheckCircle, ArrowRight, ShieldCheck } from 'lucide-react';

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
        { value: 'YAPE', label: 'Yape', icon: Smartphone, color: 'bg-[#00d1ff]/10 text-[#00d1ff] dark:bg-[#00d1ff]/20' },
        { value: 'PLIN', label: 'Plin', icon: Smartphone, color: 'bg-[#6e35cc]/10 text-[#6e35cc] dark:bg-[#6e35cc]/20' },
        { value: 'IZIPAY', label: 'Tarjeta (Izipay)', icon: CreditCard, color: 'bg-primary-50 dark:bg-primary-500/20 text-primary-500 dark:text-primary-400' },
        { value: 'TRANSFER', label: 'Transferencia', icon: Building, color: 'bg-emerald-50 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400' },
    ];

    const handleEnroll = () => {
        if (!selectedPaymentMethod) {
            setError('Seleccione un método de pago para continuar');
            return;
        }
        setError(null);
        onEnroll();
        setSuccess(true);
        setTimeout(() => {
            setShowModal(false);
            setSuccess(false);
            setSelectedPaymentMethod('');
        }, 2500);
    };

    if (!isEnrollmentOpen) {
        return (
            <Button variant="outline" disabled fullWidth className="h-14 rounded-2xl border-gray-200 dark:border-navy-800 text-gray-400 dark:text-navy-600 font-bold uppercase tracking-widest text-xs">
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
                className="h-14 rounded-2xl bg-primary-500 hover:bg-primary-600 shadow-xl shadow-primary-500/30 font-black text-sm uppercase tracking-wider group/btn transition-all duration-300"
                rightIcon={<ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />}
            >
                Inscribirme ahora
            </Button>

            <Modal
                isOpen={showModal}
                onClose={() => setShowModal(false)}
                title="Confirmar Inscripción"
                size="md"
                className="rounded-[2.5rem] overflow-hidden bg-white dark:bg-navy-900 border border-gray-100 dark:border-navy-800 transition-colors duration-300"
                footer={
                    !success ? (
                        <div className="flex gap-4 p-2 w-full">
                            <Button 
                                variant="outline" 
                                onClick={() => setShowModal(false)}
                                className="flex-1 h-12 rounded-xl font-bold border-gray-200 dark:border-navy-800 dark:text-navy-300 dark:hover:bg-navy-800 transition-all"
                            >
                                Cancelar
                            </Button>
                            <Button
                                variant="primary"
                                onClick={handleEnroll}
                                isLoading={isLoading}
                                className="flex-[1.5] h-12 rounded-xl font-bold bg-navy-800 dark:bg-primary-600 hover:bg-navy-900 dark:hover:bg-primary-500 shadow-lg shadow-navy-900/20 dark:shadow-primary-900/20 transition-all"
                            >
                                Confirmar Pago
                            </Button>
                        </div>
                    ) : null
                }
            >
                {success ? (
                    <div className="text-center py-12 px-6">
                        <div className="w-24 h-24 bg-emerald-50 dark:bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-6 relative">
                            <div className="absolute inset-0 bg-emerald-200 dark:bg-emerald-500 rounded-full animate-ping opacity-20"></div>
                            <CheckCircle className="w-12 h-12 text-emerald-500 dark:text-emerald-400 relative z-10" />
                        </div>
                        <h3 className="text-3xl font-black text-navy-800 dark:text-white mb-4 tracking-tight transition-colors">¡Inscripción Exitosa!</h3>
                        <p className="text-gray-500 dark:text-navy-400 text-lg leading-relaxed transition-colors">
                            Hemos procesado tu solicitud. En breve recibirás un correo con todos los accesos e instrucciones del curso.
                        </p>
                    </div>
                ) : (
                    <div className="space-y-8 p-2">
                        <div className="flex items-center gap-4 bg-primary-50 dark:bg-primary-500/10 p-5 rounded-2xl border border-primary-100 dark:border-primary-500/20 transition-all">
                            <div className="bg-white dark:bg-navy-800 p-2.5 rounded-xl shadow-sm text-primary-500 dark:text-primary-400 transition-colors">
                                <ShieldCheck className="w-6 h-6" />
                            </div>
                            <div>
                                <p className="text-xs font-bold text-primary-600 dark:text-primary-400 uppercase tracking-widest mb-0.5">Estado del cupo</p>
                                <p className="text-sm font-black text-navy-800 dark:text-white transition-colors">
                                    ¡Solo quedan <span className="text-primary-600 dark:text-primary-400">{availableSlots}</span> vacantes disponibles!
                                </p>
                            </div>
                        </div>

                        <div>
                            <div className="flex items-center justify-between mb-4 px-1">
                                <label className="text-sm font-black text-navy-800 dark:text-white uppercase tracking-wider transition-colors">
                                    Método de Pago
                                </label>
                                <span className="text-[10px] font-bold text-gray-400 dark:text-navy-500 uppercase transition-colors">Seguro & Encriptado</span>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                {paymentMethods.map((method) => {
                                    const Icon = method.icon;
                                    const isSelected = selectedPaymentMethod === method.value;
                                    return (
                                        <button
                                            key={method.value}
                                            onClick={() => setSelectedPaymentMethod(method.value)}
                                            className={`group p-5 border-2 rounded-[1.5rem] text-center transition-all duration-300 relative overflow-hidden ${isSelected
                                                    ? 'border-primary-500 bg-primary-50/50 dark:bg-primary-500/10'
                                                    : 'border-gray-100 dark:border-navy-800 hover:border-gray-200 dark:hover:border-navy-700 hover:bg-gray-50 dark:hover:bg-navy-800/50'
                                                }`}
                                        >
                                            {isSelected && (
                                                <div className="absolute top-2 right-2">
                                                    <CheckCircle className="w-4 h-4 text-primary-500 dark:text-primary-400" />
                                                </div>
                                            )}
                                            <div className={`w-12 h-12 mx-auto mb-3 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110 ${method.color}`}>
                                                <Icon className="w-6 h-6" />
                                            </div>
                                            <span className={`text-xs font-black uppercase tracking-wider ${isSelected ? 'text-primary-600 dark:text-primary-400' : 'text-gray-500 dark:text-navy-400'}`}>
                                                {method.label}
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {error && (
                            <Alert variant="error" className="rounded-2xl border-rose-100 dark:border-rose-500/20 bg-rose-50 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400 animate-shake">
                                <AlertCircle className="w-4 h-4" />
                                <span className="font-bold text-xs">{error}</span>
                            </Alert>
                        )}

                        <div className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-navy-800/50 rounded-2xl border border-gray-100 dark:border-navy-700 transition-all">
                            <ShieldCheck className="w-4 h-4 text-gray-400 dark:text-navy-500 mt-0.5 transition-colors" />
                            <p className="text-[10px] leading-relaxed text-gray-400 dark:text-navy-400 font-medium transition-colors">
                                Al confirmar, aceptas nuestros términos de servicio y políticas de privacidad. Tu información está protegida bajo estándares internacionales de seguridad.
                            </p>
                        </div>
                    </div>
                )}
            </Modal>
        </>
    );
};

EnrollmentButton.displayName = 'EnrollmentButton';
