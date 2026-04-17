'use client';

import React from 'react';
import { Card } from '@/components/ui/Card';
import { Search, ShoppingCart, Award, QrCode } from 'lucide-react';

const steps = [
    {
        step: 1,
        icon: Search,
        title: 'Explora Cursos',
        description: 'Encuentra el curso que mejor se adapte a tus necesidades profesionales.',
        color: 'bg-primary-500',
    },
    {
        step: 2,
        icon: ShoppingCart,
        title: 'Inscríbete y Paga',
        description: 'Completa tu inscripción y realiza el pago con tu método favorito.',
        color: 'bg-secondary-500',
    },
    {
        step: 3,
        icon: Award,
        title: 'Completa el Curso',
        description: 'Participa activamente y cumple con los requisitos de aprobación.',
        color: 'bg-accent-500',
    },
    {
        step: 4,
        icon: QrCode,
        title: 'Obtén tu Certificado',
        description: 'Recibe tu certificado digital con código QR único para validación.',
        color: 'bg-green-500',
    },
];

export const HowItWorks: React.FC = () => {
    return (
        <section className="py-20 bg-white">
            <div className="container-custom">
                <div className="text-center mb-12">
                    <h2 className="section-title">¿Cómo funciona?</h2>
                    <p className="section-subtitle">
                        Cuatro pasos simples para obtener tu certificado digital
                    </p>
                </div>

                <div className="relative">
                    {/* Línea de conexión (solo desktop) */}
                    <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gray-200 -translate-y-1/2"></div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {steps.map((step, index) => {
                            const Icon = step.icon;
                            return (
                                <div
                                    key={step.step}
                                    className="relative animate-slide-up"
                                    style={{ animationDelay: `${index * 150}ms` }}
                                >
                                    <Card variant="elevated" className="p-6 text-center relative z-10">
                                        <div className="relative mb-4">
                                            <div className={`w-16 h-16 ${step.color} rounded-full flex items-center justify-center mx-auto text-white text-2xl font-bold`}>
                                                {step.step}
                                            </div>
                                            <div className="absolute -top-2 -right-2 w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center">
                                                <Icon className="w-4 h-4 text-primary-600" />
                                            </div>
                                        </div>
                                        <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                                        <p className="text-gray-600 text-sm">{step.description}</p>
                                    </Card>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
};

HowItWorks.displayName = 'HowItWorks';
