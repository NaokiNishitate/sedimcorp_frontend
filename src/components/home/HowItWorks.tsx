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
        color: 'bg-navy-700',
    },
    {
        step: 2,
        icon: ShoppingCart,
        title: 'Inscríbete y Paga',
        description: 'Completa tu inscripción y realiza el pago con tu método favorito.',
        color: 'bg-navy-600',
    },
    {
        step: 3,
        icon: Award,
        title: 'Completa el Curso',
        description: 'Participa activamente y cumple con los requisitos de aprobación.',
        color: 'bg-navy-500',
    },
    {
        step: 4,
        icon: QrCode,
        title: 'Obtén tu Certificado',
        description: 'Recibe tu certificado digital con código QR único para validación.',
        color: 'bg-[#4375b9]',
    },
];

export const HowItWorks: React.FC = () => {
    return (
        <section className="py-32 bg-[#0f172a] text-white relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] -mr-64 -mt-64"></div>
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[120px] -ml-64 -mb-64"></div>

            <div className="container-custom relative z-10">
                <div className="max-w-3xl mb-24">
                    <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-8 leading-none">
                        EL PROCESO <br />
                        <span className="text-blue-500">SIMPLIFICADO</span>
                    </h2>
                    <p className="text-xl text-gray-400 font-medium leading-relaxed">
                        Desde la selección hasta la certificación. Un flujo optimizado diseñado para profesionales que valoran su tiempo.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {steps.map((step, index) => {
                        const Icon = step.icon;
                        return (
                            <div
                                key={step.step}
                                className="group relative p-8 bg-white/5 border border-white/10 rounded-[32px] hover:bg-white/10 transition-all duration-500"
                            >
                                <div className="mb-12 flex justify-between items-start">
                                    <div className={`w-14 h-14 ${step.color} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-500`}>
                                        <Icon className="w-7 h-7" />
                                    </div>
                                    <span className="text-6xl font-black text-white/5 group-hover:text-blue-500/20 transition-colors duration-500">
                                        0{step.step}
                                    </span>
                                </div>
                                <h3 className="text-2xl font-bold mb-4 tracking-tight">{step.title}</h3>
                                <p className="text-gray-400 font-medium leading-relaxed">{step.description}</p>
                                
                                {index < steps.length - 1 && (
                                    <div className="hidden lg:block absolute top-1/2 -right-2 w-4 h-4 bg-[#0f172a] rotate-45 border-t border-r border-white/10 z-20"></div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

HowItWorks.displayName = 'HowItWorks';
