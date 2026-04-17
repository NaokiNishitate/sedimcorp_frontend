'use client';

import React from 'react';
import { Card } from '@/components/ui/Card';
import { Shield, FileCheck, QrCode, CreditCard, Users, Award } from 'lucide-react';

const features = [
    {
        icon: Shield,
        title: 'Seguridad Garantizada',
        description: 'Certificados con hash único y código QR para validación instantánea.',
        color: 'text-primary-600',
        bgColor: 'bg-primary-100',
    },
    {
        icon: FileCheck,
        title: 'Certificados Digitales',
        description: 'Generación automática de certificados en formato PDF con diseño profesional.',
        color: 'text-secondary-600',
        bgColor: 'bg-secondary-100',
    },
    {
        icon: QrCode,
        title: 'Validación en Línea',
        description: 'Escanea el código QR y verifica la autenticidad al instante.',
        color: 'text-accent-600',
        bgColor: 'bg-accent-100',
    },
    {
        icon: CreditCard,
        title: 'Múltiples Métodos de Pago',
        description: 'Paga con Yape, Plin, tarjeta o transferencia bancaria.',
        color: 'text-green-600',
        bgColor: 'bg-green-100',
    },
    {
        icon: Users,
        title: 'Gestión de Usuarios',
        description: 'Administra participantes, instructores y cursos desde un solo lugar.',
        color: 'text-blue-600',
        bgColor: 'bg-blue-100',
    },
    {
        icon: Award,
        title: 'Trazabilidad Completa',
        description: 'Historial completo de emisión y validación de certificados.',
        color: 'text-purple-600',
        bgColor: 'bg-purple-100',
    },
];

export const Features: React.FC = () => {
    return (
        <section className="py-20 bg-gray-50">
            <div className="container-custom">
                <div className="text-center mb-12">
                    <h2 className="section-title">¿Por qué elegir SEDIMCORP?</h2>
                    <p className="section-subtitle">
                        Ofrecemos una plataforma completa y segura para la gestión de certificados digitales.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => {
                        const Icon = feature.icon;
                        return (
                            <Card
                                key={index}
                                variant="elevated"
                                className="p-6 text-center group hover:shadow-2xl transition-all duration-300 animate-fade-in"
                                style={{ animationDelay: `${index * 100}ms` }}
                            >
                                <div className={`w-16 h-16 ${feature.bgColor} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                                    <Icon className={`w-8 h-8 ${feature.color}`} />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                                <p className="text-gray-600">{feature.description}</p>
                            </Card>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

Features.displayName = 'Features';
