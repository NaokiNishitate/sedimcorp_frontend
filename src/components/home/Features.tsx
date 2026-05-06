'use client';

import React from 'react';
import { Card } from '@/components/ui/Card';
import { Shield, FileCheck, QrCode, CreditCard, Users, Award } from 'lucide-react';

const features = [
    {
        icon: Shield,
        title: 'Seguridad Garantizada',
        description: 'Certificados con hash único y código QR para validación instantánea y segura.',
        color: 'text-navy-500',
        bgColor: 'bg-navy-50',
    },
    {
        icon: FileCheck,
        title: 'Certificados Digitales',
        description: 'Generación automática de certificados en formato PDF con diseño profesional y personalizado.',
        color: 'text-[#4375b9]',
        bgColor: 'bg-blue-50',
    },
    {
        icon: QrCode,
        title: 'Validación en Línea',
        description: 'Cualquier persona puede verificar la autenticidad escaneando el código QR al instante.',
        color: 'text-navy-700',
        bgColor: 'bg-gray-50',
    },
    {
        icon: CreditCard,
        title: 'Pagos Flexibles',
        description: 'Integración con múltiples métodos de pago para una experiencia de usuario fluida.',
        color: 'text-navy-500',
        bgColor: 'bg-navy-50',
    },
    {
        icon: Users,
        title: 'Gestión Institucional',
        description: 'Administra participantes, instructores y cursos desde un panel de control avanzado.',
        color: 'text-[#4375b9]',
        bgColor: 'bg-blue-50',
    },
    {
        icon: Award,
        title: 'Reconocimiento',
        description: 'Impulsa tu carrera profesional con credenciales digitales de alto impacto visual.',
        color: 'text-navy-700',
        bgColor: 'bg-gray-50',
    },
];

export const Features: React.FC = () => {
    return (
        <section className="py-24 bg-white relative overflow-hidden">
            <div className="container-custom">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-20 gap-8">
                    <div className="max-w-2xl space-y-6">
                        <div className="inline-block px-4 py-1.5 bg-blue-50 text-blue-600 rounded-full text-sm font-bold tracking-wider uppercase">
                            Excelencia Tecnológica
                        </div>
                        <h2 className="text-5xl md:text-6xl font-black text-gray-900 tracking-tight leading-none">
                            SEGURIDAD QUE <br />
                            <span className="text-blue-600">INSPIRA CONFIANZA</span>
                        </h2>
                    </div>
                    <p className="text-xl text-gray-500 max-w-md font-medium leading-relaxed">
                        Nuestra infraestructura está diseñada para garantizar que cada certificado sea único, inmutable y verificable al instante.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {features.map((feature, index) => {
                        const Icon = feature.icon;
                        return (
                            <div
                                key={index}
                                className="group p-10 rounded-[32px] bg-white border border-gray-100 hover:border-blue-100 transition-all duration-500 hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.08)] relative overflow-hidden"
                            >
                                {/* Hover Gradient Background */}
                                <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                
                                <div className="relative z-10">
                                    <div className={`w-16 h-16 ${feature.bgColor} rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-sm`}>
                                        <Icon className={`w-8 h-8 ${feature.color}`} />
                                    </div>
                                    <h3 className="text-2xl font-black text-gray-900 mb-4 tracking-tight group-hover:text-blue-600 transition-colors">
                                        {feature.title}
                                    </h3>
                                    <p className="text-gray-500 font-medium leading-relaxed text-lg">
                                        {feature.description}
                                    </p>
                                </div>
                                
                                {/* Bottom Accent Line */}
                                <div className="absolute bottom-0 left-10 right-10 h-1 bg-blue-600 rounded-t-full scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center"></div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

Features.displayName = 'Features';
