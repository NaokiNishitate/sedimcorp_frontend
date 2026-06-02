'use client';

import React from 'react';
import { Button } from '@/components/ui/Button';
import { ArrowRight, Shield, FileCheck, QrCode, Sparkles, Award, ChevronDown } from 'lucide-react';
import Link from 'next/link';

export const Hero: React.FC = () => {
    const scrollToFeatures = () => {
        const featuresSection = document.getElementById('features');
        if (featuresSection) {
            featuresSection.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section className="relative min-h-screen bg-navy-700 dark:bg-navy-950 text-white overflow-hidden flex items-center transition-all duration-700">
            {/* Background Effects - Palette: Cyber Navy & Electric Blue */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary-600/20 dark:bg-primary-500/10 rounded-full blur-[120px] animate-pulse-slow"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-primary-400/20 dark:bg-navy-800/40 rounded-full blur-[120px] animate-pulse-slow"></div>
                <div className="absolute inset-0 bg-[url('/images/grid-pattern.svg')] opacity-[0.03] dark:opacity-[0.07]"></div>
            </div>

            <div className="relative z-10 container-custom pt-40 pb-40">
                <div className="grid lg:grid-cols-2 gap-20 lg:gap-32 items-center">
                    <div className="space-y-10 animate-fade-in">
                        <div className="inline-flex items-center space-x-3 bg-white/10 dark:bg-primary-500/10 backdrop-blur-md px-6 py-2.5 rounded-full border border-white/20 dark:border-primary-400/20 shadow-2xl transition-all duration-500">
                            <div className="w-2.5 h-2.5 bg-accent-500 dark:bg-accent-400 rounded-full animate-ping"></div>
                            <span className="text-xs font-black tracking-[0.3em] uppercase text-primary-50">Certificación Elite</span>
                        </div>

                        <h1 className="text-7xl md:text-8xl lg:text-[110px] font-black leading-[0.8] tracking-tighter">
                            IMPULSA <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-300 via-white to-primary-200 dark:from-primary-400 dark:via-white dark:to-primary-600">
                                TU ÉXITO
                            </span>
                        </h1>

                        <p className="text-xl md:text-2xl text-primary-50/80 dark:text-gray-300 leading-relaxed max-w-xl font-medium transition-colors duration-500">
                            Emisión y validación de certificados seguros con tecnología de vanguardia. La excelencia profesional, respaldada digitalmente.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-8 pt-8">
                            <Link href="/courses">
                                <Button 
                                    size="lg" 
                                    className="w-full sm:w-auto bg-primary-500 hover:bg-primary-600 text-white px-12 py-8 text-2xl font-black rounded-3xl shadow-[0_20px_60px_-10px_rgba(14,135,235,0.5)] hover:shadow-primary-500/60 hover:-translate-y-2 active:scale-95 transition-all duration-300 flex items-center justify-center space-x-4"
                                >
                                    <span>Explorar</span>
                                    <ArrowRight className="w-8 h-8" />
                                </Button>
                            </Link>
                            <Link href="/validate">
                                <Button 
                                    variant="outline" 
                                    size="lg" 
                                    className="w-full sm:w-auto border-2 border-white/20 bg-white/5 backdrop-blur-md text-white hover:bg-white/10 px-12 py-8 text-2xl font-black rounded-3xl hover:-translate-y-2 active:scale-95 transition-all duration-300"
                                >
                                    Validar QR
                                </Button>
                            </Link>
                        </div>

                        <div className="flex items-center space-x-20 pt-10 border-t border-white/10">
                            <div className="space-y-0.5 group cursor-default">
                                <div className="text-5xl font-black tracking-tighter text-white group-hover:text-accent-500 dark:group-hover:text-accent-400 transition-colors">+15K</div>
                                <div className="text-navy-600 dark:text-primary-300 text-[10px] uppercase tracking-[0.3em] font-black">Usuarios Activos</div>
                            </div>
                            <div className="space-y-0.5 group cursor-default">
                                <div className="text-5xl font-black tracking-tighter text-white group-hover:text-accent-500 dark:group-hover:text-accent-400 transition-colors">100%</div>
                                <div className="text-navy-600 dark:text-primary-300 text-[10px] uppercase tracking-[0.3em] font-black">Seguridad QR</div>
                            </div>
                        </div>
                    </div>

                    <div className="hidden lg:block relative animate-float">
                        <div className="relative p-10">
                            {/* Outer Glow - Palette: Deep Blue Glow */}
                            <div className="absolute inset-0 bg-primary-600/20 dark:bg-primary-500/10 rounded-[60px] blur-[60px] animate-pulse-slow"></div>
                            
                            {/* Main Visual Element */}
                            <div className="relative bg-white/5 backdrop-blur-xl border border-white/20 p-8 rounded-[60px] shadow-2xl overflow-hidden group transition-all duration-500 hover:border-white/40">
                                <div className="absolute inset-0 bg-gradient-to-br from-primary-600/30 via-transparent to-navy-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                                <div className="aspect-[4/5] bg-navy-800 dark:bg-black rounded-[48px] overflow-hidden relative border border-white/5">
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="space-y-12 text-center p-14">
                                            <div className="w-32 h-32 bg-primary-600/20 rounded-[32px] flex items-center justify-center mx-auto border border-primary-500/30 shadow-inner group-hover:scale-110 transition-transform duration-700">
                                                <Shield className="w-16 h-16 text-primary-400 dark:text-primary-300" />
                                            </div>
                                            <div className="space-y-6">
                                                <div className="h-4 w-64 bg-white/10 rounded-full mx-auto animate-pulse"></div>
                                                <div className="h-4 w-48 bg-white/5 rounded-full mx-auto"></div>
                                            </div>
                                            <div className="pt-12">
                                                <div className="w-44 h-44 bg-white rounded-[40px] p-8 mx-auto shadow-2xl group-hover:rotate-6 transition-transform duration-700">
                                                    <QrCode className="w-full h-full text-navy-700" />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    
                                    {/* Floating elements inside */}
                                    <div className="absolute top-12 right-12 bg-primary-600 p-6 rounded-3xl shadow-2xl animate-bounce-slow border border-white/20">
                                        <Award className="w-10 h-10 text-white" />
                                    </div>
                                    <div className="absolute bottom-24 left-12 bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-3xl shadow-2xl hover:scale-110 transition-transform">
                                        <FileCheck className="w-10 h-10 text-primary-400 dark:text-accent-400" />
                                    </div>
                                </div>
                            </div>

                            {/* Outer Floating elements - Palette: High Contrast */}
                            <div className="absolute -top-10 -right-10 bg-accent-500 dark:bg-accent-400 p-10 rounded-[32px] shadow-2xl border border-white/20 rotate-12 animate-pulse-slow hover:scale-110 transition-transform cursor-pointer">
                                <Sparkles className="w-12 h-12 text-white" />
                            </div>
                            <div className="absolute -bottom-4 -left-10 bg-white dark:bg-navy-900 p-10 rounded-[40px] shadow-2xl border border-gray-100 dark:border-gray-800 -rotate-6 hover:rotate-0 transition-all duration-500">
                                <div className="flex items-center space-x-8">
                                    <div className="w-16 h-16 bg-green-50 dark:bg-green-900/20 rounded-2xl flex items-center justify-center border border-green-100 dark:border-green-800/30">
                                        <div className="w-5 h-5 bg-green-500 rounded-full animate-pulse"></div>
                                    </div>
                                    <div>
                                        <div className="text-navy-700 dark:text-white font-black text-xl uppercase tracking-tighter leading-none mb-1">Validado</div>
                                        <div className="text-gray-400 dark:text-gray-500 text-sm font-black uppercase tracking-widest">Blockchain Ready</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Scroll Down Button */}
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 animate-bounce">
                <button 
                    onClick={scrollToFeatures}
                    className="flex flex-col items-center gap-3 group text-white/50 hover:text-white transition-colors duration-300"
                    aria-label="Scroll Down"
                >
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] ml-[0.3em]">Explorar</span>
                    <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:border-white/40 transition-colors">
                        <ChevronDown className="w-6 h-6" />
                    </div>
                </button>
            </div>

            {/* Bottom transition */}
            <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-white dark:from-navy-950 to-transparent pointer-events-none"></div>
        </section>
    );
};

Hero.displayName = 'Hero';
