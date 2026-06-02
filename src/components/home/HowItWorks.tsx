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
        <section className="py-40 bg-gray-50 dark:bg-navy-950 text-gray-900 dark:text-white relative overflow-hidden transition-colors duration-500">
            {/* Background Decoration - Palette: Ambient Navy Glow */}
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary-500/5 dark:bg-primary-500/10 rounded-full blur-[140px] -mr-96 -mt-96"></div>
            <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-primary-500/5 dark:bg-primary-500/5 rounded-full blur-[140px] -ml-96 -mb-96"></div>

            <div className="container-custom relative z-10">
                <div className="max-w-5xl mb-40 space-y-10 animate-fade-in">
                    <div className="inline-block px-6 py-2.5 bg-navy-100 dark:bg-primary-900/30 text-navy-700 dark:text-primary-300 rounded-2xl text-xs font-black tracking-[0.2em] uppercase border border-navy-200 dark:border-primary-800/30">
                        Flujo de Trabajo
                    </div>
                    <h2 className="text-6xl md:text-8xl font-black tracking-tighter mb-10 leading-[0.85] text-navy-700 dark:text-white transition-colors">
                        EL PROCESO <br />
                        <span className="text-primary-500">SIMPLIFICADO</span>
                    </h2>
                    <p className="text-2xl text-gray-500 dark:text-gray-400 font-medium leading-relaxed max-w-3xl transition-colors">
                        Un flujo optimizado diseñado para profesionales que valoran su tiempo y buscan excelencia en cada paso de su carrera.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
                    {steps.map((step, index) => {
                        const Icon = step.icon;
                        return (
                            <div
                                key={step.step}
                                className="group relative p-12 bg-white dark:bg-navy-900/40 border border-gray-100 dark:border-gray-800/50 rounded-[56px] hover:bg-gray-50 dark:hover:bg-navy-800/60 transition-all duration-500 shadow-xl hover:shadow-2xl hover:-translate-y-3"
                            >
                                <div className="mb-20 flex justify-between items-start">
                                    <div className={`w-20 h-20 ${step.step === 4 ? 'bg-primary-500' : 'bg-navy-700'} rounded-[28px] flex items-center justify-center shadow-2xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                                        <Icon className="w-10 h-10 text-white" />
                                    </div>
                                    <span className="text-8xl font-black text-gray-100 dark:text-white/5 group-hover:text-primary-500/20 dark:group-hover:text-primary-500/10 transition-colors duration-500 select-none leading-none">
                                        {step.step}
                                    </span>
                                </div>
                                <h3 className="text-3xl font-black mb-6 tracking-tight text-navy-700 dark:text-white transition-colors">{step.title}</h3>
                                <p className="text-gray-500 dark:text-gray-400 font-medium leading-relaxed transition-colors text-lg">{step.description}</p>
                                
                                {index < steps.length - 1 && (
                                    <div className="hidden lg:block absolute top-1/2 -right-6 w-12 h-12 bg-gray-50 dark:bg-navy-950 rotate-45 border-t border-r border-gray-100 dark:border-gray-800 z-20 transition-colors duration-500"></div>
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
