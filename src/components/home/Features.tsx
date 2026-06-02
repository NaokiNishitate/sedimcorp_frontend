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
        <section id="features" className="py-40 bg-white dark:bg-navy-950 relative overflow-hidden transition-colors duration-500">
            <div className="container-custom">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-32 gap-12">
                    <div className="max-w-3xl space-y-10 animate-fade-in">
                        <div className="inline-block px-6 py-2.5 bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 rounded-2xl text-xs font-black tracking-[0.2em] uppercase border border-primary-100 dark:border-primary-800/30">
                            Excelencia Tecnológica
                        </div>
                        <h2 className="text-6xl md:text-8xl font-black text-navy-700 dark:text-white tracking-tight leading-[0.9] transition-colors">
                            SEGURIDAD QUE <br />
                            <span className="text-primary-500">INSPIRA CONFIANZA</span>
                        </h2>
                    </div>
                    <p className="text-2xl text-gray-500 dark:text-gray-400 max-w-md font-medium leading-relaxed transition-colors border-l-4 border-accent-500 dark:border-accent-400 pl-10">
                        Nuestra infraestructura está diseñada para garantizar que cada certificado sea único, inmutable y verificable al instante.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-14">
                    {features.map((feature, index) => {
                        const Icon = feature.icon;
                        return (
                            <div
                                key={index}
                                className="group p-14 rounded-[56px] bg-gray-50 dark:bg-navy-900/50 border border-gray-100 dark:border-gray-800/50 hover:border-primary-300 dark:hover:border-primary-700/50 transition-all duration-500 hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.08)] dark:hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.4)] relative overflow-hidden"
                            >
                                {/* Hover Gradient Background - Palette: Cyber Glow */}
                                <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                
                                <div className="relative z-10">
                                    <div className={`w-24 h-24 bg-white dark:bg-navy-800 rounded-[32px] flex items-center justify-center mb-12 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-xl border border-gray-50 dark:border-gray-700`}>
                                        <Icon className={`w-12 h-12 text-primary-500`} />
                                    </div>
                                    <h3 className="text-3xl font-black text-navy-700 dark:text-white mb-8 tracking-tight group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                                        {feature.title}
                                    </h3>
                                    <p className="text-gray-500 dark:text-gray-400 font-medium leading-relaxed text-xl transition-colors">
                                        {feature.description}
                                    </p>
                                </div>
                                
                                {/* Bottom Accent Line */}
                                <div className="absolute bottom-0 left-14 right-14 h-2 bg-primary-500 rounded-t-full scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center"></div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

Features.displayName = 'Features';
