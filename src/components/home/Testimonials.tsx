'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Avatar } from '@/components/ui/Avatar';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const testimonials = [
    {
        id: 1,
        name: 'Carlos Mendoza',
        role: 'Ingeniero Civil',
        image: null,
        content: 'Excelente plataforma, el proceso de certificación fue rápido y sencillo. El certificado digital con QR es muy profesional.',
        rating: 5,
    },
    {
        id: 2,
        name: 'María Fernández',
        role: 'Contadora Pública',
        image: null,
        content: 'Los cursos son de alta calidad y el sistema de validación de certificados es muy útil para compartir con empleadores.',
        rating: 5,
    },
    {
        id: 3,
        name: 'José Ramírez',
        role: 'Ingeniero Industrial',
        image: null,
        content: 'La facilidad para obtener mi certificado y la posibilidad de validarlo en línea me ha ayudado mucho en mi carrera.',
        rating: 4,
    },
];

export const Testimonials: React.FC = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const next = () => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    };

    const prev = () => {
        setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    };

    const current = testimonials[currentIndex];

    return (
        <section className="py-40 bg-white dark:bg-navy-950 text-navy-900 dark:text-gray-100 relative overflow-hidden transition-colors duration-500">
            {/* Decoración de fondo sutil con los nuevos colores navy */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-navy-200 dark:via-gray-800 to-transparent"></div>
            <div className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-primary-100/30 dark:bg-primary-900/10 blur-[140px] rounded-full"></div>
            <div className="absolute -bottom-32 -right-32 w-[500px] h-[500px] bg-accent-100/20 dark:bg-accent-900/5 blur-[140px] rounded-full"></div>

            <div className="container-custom relative z-10">
                <div className="text-center mb-24 animate-fade-in">
                    <h2 className="text-5xl md:text-7xl font-black mb-10 text-navy-700 dark:text-white transition-colors tracking-tighter">
                        LO QUE DICEN NUESTROS <br />
                        <span className="text-primary-500 uppercase">Especialistas</span>
                    </h2>
                    <p className="text-2xl text-gray-500 dark:text-gray-400 max-w-3xl mx-auto font-medium transition-colors leading-relaxed">
                        La confianza de nuestros alumnos es el motor que nos impulsa a seguir innovando en certificación digital.
                    </p>
                </div>

                <div className="max-w-5xl mx-auto px-6">
                    <Card className="bg-white dark:bg-navy-900/50 border border-gray-100 dark:border-gray-800 shadow-2xl overflow-hidden animate-scale-up transition-all duration-700 rounded-[56px]">
                        <div className="p-14 md:p-24 text-center">
                            <div className="flex justify-center mb-12 relative">
                                <div className="absolute inset-0 bg-primary-100 dark:bg-primary-900/30 blur-3xl rounded-full"></div>
                                <Avatar
                                    src={current.image}
                                    name={current.name}
                                    className="w-32 h-32 border-8 border-white dark:border-navy-800 shadow-2xl relative z-10"
                                />
                            </div>
                            <div className="flex justify-center gap-2 mb-10">
                                {[...Array(5)].map((_, i) => (
                                    <Star
                                        key={i}
                                        className={`w-8 h-8 ${i < current.rating ? 'text-accent-500 dark:text-accent-400 fill-accent-500 dark:fill-accent-400' : 'text-gray-200 dark:text-gray-800'
                                            }`}
                                    />
                                ))}
                            </div>
                            <p className="text-2xl md:text-3xl mb-14 italic text-navy-800 dark:text-gray-200 leading-relaxed font-medium transition-colors">
                                "{current.content}"
                            </p>
                            <div>
                                <p className="font-black text-3xl text-navy-700 dark:text-white mb-2 transition-colors">{current.name}</p>
                                <p className="text-primary-500 dark:text-primary-400 font-black tracking-[0.2em] uppercase text-sm">{current.role}</p>
                            </div>
                        </div>
                    </Card>

                    <div className="flex justify-center items-center gap-12 mt-14">
                        <Button
                            variant="outline"
                            onClick={prev}
                            className="w-16 h-16 rounded-3xl border-gray-200 dark:border-gray-800 text-navy-700 dark:text-gray-300 hover:bg-primary-500 hover:text-white hover:border-primary-500 transition-all p-0 flex items-center justify-center shadow-lg"
                        >
                            <ChevronLeft className="w-8 h-8" />
                        </Button>
                        <div className="flex gap-4">
                            {testimonials.map((_, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setCurrentIndex(idx)}
                                    className={`h-3 rounded-full transition-all duration-500 ${idx === currentIndex ? 'bg-primary-500 w-14' : 'bg-gray-200 dark:bg-gray-800 w-3'
                                        }`}
                                />
                            ))}
                        </div>
                        <Button
                            variant="outline"
                            onClick={next}
                            className="w-16 h-16 rounded-3xl border-gray-200 dark:border-gray-800 text-navy-700 dark:text-gray-300 hover:bg-primary-500 hover:text-white hover:border-primary-500 transition-all p-0 flex items-center justify-center shadow-lg"
                        >
                            <ChevronRight className="w-8 h-8" />
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
};

Testimonials.displayName = 'Testimonials';
