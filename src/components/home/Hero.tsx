'use client';

import React from 'react';
import { Button } from '@/components/ui/Button';
import { ArrowRight, Shield, FileCheck, QrCode, Sparkles, Award } from 'lucide-react';
import Link from 'next/link';

export const Hero: React.FC = () => {
    return (
        <section className="relative min-h-screen bg-[#2c3c5f] text-white overflow-hidden flex items-center">
            {/* Background Effects */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#4375b9] rounded-full blur-[120px] opacity-20 animate-pulse-slow"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#4375b9] rounded-full blur-[120px] opacity-20 animate-pulse-slow"></div>
                <div className="absolute inset-0 bg-[url('/images/grid-pattern.svg')] opacity-5"></div>
            </div>

            <div className="relative z-10 container-custom pt-32 pb-20">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div className="space-y-10 animate-fade-in">
                        <div className="inline-flex items-center space-x-2 bg-white/5 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 shadow-xl">
                            <div className="w-2 h-2 bg-blue-400 rounded-full animate-ping"></div>
                            <span className="text-sm font-bold tracking-widest uppercase text-blue-200">Plataforma de Certificación Elite</span>
                        </div>

                        <h1 className="text-6xl md:text-7xl lg:text-8xl font-black leading-[0.9] tracking-tighter">
                            IMPULSA TU <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-white">
                                FUTURO
                            </span>
                        </h1>

                        <p className="text-xl md:text-2xl text-blue-100/70 leading-relaxed max-w-xl font-medium">
                            Emisión y validación de certificados seguros con tecnología de vanguardia. La excelencia profesional, respaldada digitalmente.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-6 pt-4">
                            <Link href="/courses">
                                <Button 
                                    size="lg" 
                                    className="w-full sm:w-auto bg-blue-500 hover:bg-blue-600 text-white px-10 py-8 text-xl font-black rounded-2xl shadow-[0_20px_50px_rgba(59,130,246,0.3)] hover:shadow-blue-500/40 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center space-x-3"
                                >
                                    <span>Ver Cursos</span>
                                    <ArrowRight className="w-6 h-6" />
                                </Button>
                            </Link>
                            <Link href="/validate">
                                <Button 
                                    variant="outline" 
                                    size="lg" 
                                    className="w-full sm:w-auto border-2 border-white/20 bg-white/5 backdrop-blur-md text-white hover:bg-white/10 px-10 py-8 text-xl font-black rounded-2xl hover:-translate-y-1 transition-all duration-300"
                                >
                                    Validar QR
                                </Button>
                            </Link>
                        </div>

                        <div className="flex items-center space-x-12 pt-12 border-t border-white/5">
                            <div className="space-y-1">
                                <div className="text-4xl font-black tracking-tighter">+15K</div>
                                <div className="text-blue-300/60 text-xs uppercase tracking-[0.2em] font-bold">Usuarios Activos</div>
                            </div>
                            <div className="space-y-1">
                                <div className="text-4xl font-black tracking-tighter">100%</div>
                                <div className="text-blue-300/60 text-xs uppercase tracking-[0.2em] font-bold">Seguridad QR</div>
                            </div>
                        </div>
                    </div>

                    <div className="hidden lg:block relative animate-float">
                        <div className="relative">
                            {/* Decorative background for image */}
                            <div className="absolute -inset-4 bg-gradient-to-tr from-blue-500/20 to-transparent rounded-[40px] blur-2xl"></div>
                            
                            {/* Main Visual Element */}
                            <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 p-4 rounded-[40px] shadow-2xl overflow-hidden group">
                                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                <div className="aspect-[4/5] bg-[#1e293b] rounded-[32px] overflow-hidden relative">
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="space-y-8 text-center p-12">
                                            <div className="w-24 h-24 bg-blue-500/20 rounded-3xl flex items-center justify-center mx-auto border border-blue-500/30">
                                                <Shield className="w-12 h-12 text-blue-400" />
                                            </div>
                                            <div className="space-y-4">
                                                <div className="h-4 w-48 bg-white/10 rounded-full mx-auto"></div>
                                                <div className="h-4 w-32 bg-white/5 rounded-full mx-auto"></div>
                                            </div>
                                            <div className="pt-8">
                                                <div className="w-32 h-32 bg-white rounded-3xl p-4 mx-auto shadow-2xl">
                                                    <QrCode className="w-full h-full text-[#2c3c5f]" />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    
                                    {/* Floating elements inside */}
                                    <div className="absolute top-10 right-10 bg-blue-500 p-4 rounded-2xl shadow-xl animate-bounce-slow">
                                        <Award className="w-6 h-6 text-white" />
                                    </div>
                                    <div className="absolute bottom-20 left-10 bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl shadow-xl">
                                        <FileCheck className="w-6 h-6 text-blue-400" />
                                    </div>
                                </div>
                            </div>

                            {/* Outer Floating elements */}
                            <div className="absolute -top-10 -right-10 bg-[#4375b9] p-6 rounded-3xl shadow-2xl border border-white/10 rotate-12 animate-pulse-slow">
                                <Sparkles className="w-8 h-8 text-white" />
                            </div>
                            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-3xl shadow-2xl border border-gray-100 -rotate-6">
                                <div className="flex items-center space-x-4">
                                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                    </div>
                                    <div>
                                        <div className="text-gray-900 font-bold text-sm uppercase tracking-tighter">Validado</div>
                                        <div className="text-gray-400 text-xs font-medium">Blockchain Ready</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom transition */}
            <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-white to-transparent pointer-events-none"></div>
        </section>
    );
};

Hero.displayName = 'Hero';
