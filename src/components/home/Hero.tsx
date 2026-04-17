'use client';

import React from 'react';
import { Button } from '@/components/ui/Button';
import { ArrowRight, Shield, FileCheck, QrCode } from 'lucide-react';
import Link from 'next/link';

export const Hero: React.FC = () => {
    return (
        <section className="relative bg-gradient-primary text-white overflow-hidden">
            {/* Fondo animado */}
            <div className="absolute inset-0 bg-black opacity-20"></div>
            <div className="absolute inset-0 animate-gradient opacity-30"></div>

            {/* Patrón de fondo */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute top-20 left-10 w-64 h-64 bg-white rounded-full blur-3xl"></div>
                <div className="absolute bottom-20 right-10 w-80 h-80 bg-white rounded-full blur-3xl"></div>
            </div>

            <div className="relative container-custom py-20 md:py-32">
                <div className="text-center animate-slide-up">
                    <div className="flex justify-center mb-6">
                        <div className="bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
                            <span className="text-sm font-medium">Plataforma de Certificación Digital</span>
                        </div>
                    </div>

                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
                        Certificación Digital
                        <span className="block text-accent-500">para Profesionales</span>
                    </h1>

                    <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto opacity-90">
                        Genera, gestiona y valida certificados digitales de forma segura,
                        rápida y confiable con SEDIMCORP.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href="/courses">
                            <Button variant="primary" size="lg" className="bg-white text-primary-600 hover:bg-gray-100">
                                Ver Cursos
                                <ArrowRight className="w-4 h-4 ml-2" />
                            </Button>
                        </Link>
                        <Link href="/validate">
                            <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-primary-600">
                                Validar Certificado
                            </Button>
                        </Link>
                    </div>

                    {/* Estadísticas rápidas */}
                    <div className="mt-16 flex flex-wrap justify-center gap-8">
                        <div className="text-center">
                            <div className="text-3xl font-bold">5000+</div>
                            <div className="text-sm opacity-80">Certificados Emitidos</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl font-bold">100+</div>
                            <div className="text-sm opacity-80">Cursos Disponibles</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl font-bold">3000+</div>
                            <div className="text-sm opacity-80">Profesionales</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

Hero.displayName = 'Hero';
