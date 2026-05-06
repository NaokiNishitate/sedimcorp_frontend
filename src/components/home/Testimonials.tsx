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
        <section className="py-24 bg-white text-navy-900 relative overflow-hidden">
            {/* Decoración de fondo sutil con los nuevos colores navy */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-navy-200 to-transparent"></div>
            <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary-100/50 blur-[120px] rounded-full"></div>

            <div className="container-custom relative z-10">
                <div className="text-center mb-16 animate-fade-in">
                    <h2 className="text-4xl md:text-5xl font-bold mb-6 text-navy-900">
                        Lo que dicen nuestros <span className="text-primary-600">especialistas</span>
                    </h2>
                    <p className="text-navy-600 text-lg max-w-2xl mx-auto">
                        La confianza de nuestros alumnos es el motor que nos impulsa a seguir innovando en certificación digital.
                    </p>
                </div>

                <div className="max-w-4xl mx-auto px-4">
                    <Card className="bg-white border border-navy-200 shadow-xl shadow-navy-900/5 overflow-hidden animate-scale-up">
                        <div className="p-10 md:p-16 text-center">
                            <div className="flex justify-center mb-8 relative">
                                <div className="absolute inset-0 bg-primary-100 blur-2xl rounded-full"></div>
                                <Avatar
                                    src={current.image}
                                    name={current.name}
                                    className="w-24 h-24 border-4 border-white shadow-lg relative z-10"
                                />
                            </div>
                            <div className="flex justify-center gap-1.5 mb-8">
                                {[...Array(5)].map((_, i) => (
                                    <Star
                                        key={i}
                                        className={`w-6 h-6 ${i < current.rating ? 'text-accent-500 fill-accent-500' : 'text-navy-200'
                                            }`}
                                    />
                                ))}
                            </div>
                            <p className="text-xl md:text-2xl mb-10 italic text-navy-800 leading-relaxed font-medium">
                                "{current.content}"
                            </p>
                            <div>
                                <p className="font-bold text-2xl text-navy-900 mb-1">{current.name}</p>
                                <p className="text-primary-600 font-semibold tracking-wide uppercase text-sm">{current.role}</p>
                            </div>
                        </div>
                    </Card>

                    <div className="flex justify-center items-center gap-8 mt-10">
                        <Button
                            variant="outline"
                            onClick={prev}
                            className="w-12 h-12 rounded-full border-navy-300 text-navy-700 hover:bg-navy-50 transition-all p-0 flex items-center justify-center"
                        >
                            <ChevronLeft className="w-6 h-6" />
                        </Button>
                        <div className="flex gap-3">
                            {testimonials.map((_, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setCurrentIndex(idx)}
                                    className={`h-2.5 rounded-full transition-all duration-300 ${idx === currentIndex ? 'bg-primary-600 w-10' : 'bg-navy-200 w-2.5'
                                        }`}
                                />
                            ))}
                        </div>
                        <Button
                            variant="outline"
                            onClick={next}
                            className="w-12 h-12 rounded-full border-navy-300 text-navy-700 hover:bg-navy-50 transition-all p-0 flex items-center justify-center"
                        >
                            <ChevronRight className="w-6 h-6" />
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
    }

;

Testimonials.displayName = 'Testimonials';
