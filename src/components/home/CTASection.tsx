'use client';

import React from 'react';
import { Button } from '@/components/ui/Button';
import { ArrowRight, Award, QrCode, Shield } from 'lucide-react';
import Link from 'next/link';

export const CTASection: React.FC = () => {
    return (
        <section className="py-32 bg-white dark:bg-navy-950 transition-colors duration-500">
            <div className="container-custom">
                <div className="relative overflow-hidden rounded-[56px] bg-gradient-to-br from-navy-700 via-navy-800 to-primary-600 dark:from-navy-950 dark:via-navy-900 dark:to-primary-900 p-16 md:p-28 text-center shadow-2xl border border-white/10 dark:border-gray-800 transition-all duration-700">
                    {/* Decorative Elements */}
                    <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-primary-500/20 dark:bg-primary-500/10 rounded-full blur-[100px] transition-opacity animate-pulse-slow"></div>
                    <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-96 h-96 bg-accent-500/20 dark:bg-black/40 rounded-full blur-[100px] transition-opacity"></div>

                    <div className="relative z-10 max-w-4xl mx-auto space-y-12 animate-fade-in">
                        <div className="flex justify-center">
                            <div className="bg-white/10 dark:bg-primary-500/10 backdrop-blur-md rounded-[32px] p-6 border border-white/20 dark:border-primary-400/20 shadow-xl">
                                <Shield className="w-14 h-14 text-accent-500 dark:text-accent-400" />
                            </div>
                        </div>

                        <h2 className="text-5xl md:text-6xl lg:text-8xl font-black text-white tracking-tighter leading-[0.9]">
                            ¿LISTO PARA EL <br />
                            <span className="text-primary-300">SIGUIENTE NIVEL?</span>
                        </h2>

                        <p className="text-2xl md:text-3xl text-primary-100/80 dark:text-gray-300 leading-relaxed font-medium">
                            Únete a SEDIMCORP y descubre la forma más segura y eficiente de gestionar certificados digitales.
                            <br className="hidden md:block" /> La excelencia merece ser certificada.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-8 justify-center pt-10">
                            <Link href="/register">
                                <Button 
                                    size="lg" 
                                    className="bg-white text-navy-700 hover:bg-primary-50 dark:bg-white dark:text-navy-900 px-14 py-9 text-2xl font-black rounded-[32px] shadow-2xl transition-all duration-300 hover:-translate-y-2"
                                >
                                    Empieza Gratis
                                    <ArrowRight className="w-8 h-8 ml-3" />
                                </Button>
                            </Link>
                            <Link href="/contact">
                                <Button 
                                    variant="outline" 
                                    size="lg" 
                                    className="border-2 border-white/30 text-white hover:bg-white/10 px-14 py-9 text-2xl font-black rounded-[32px] backdrop-blur-md transition-all duration-300 hover:-translate-y-2"
                                >
                                    Contactar Soporte
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

CTASection.displayName = 'CTASection';
