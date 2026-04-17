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
        <section className="py-20 bg-gradient-primary text-white">
            <div className="container-custom">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Lo que dicen nuestros alumnos</h2>
                    <p className="text-white/80 max-w-2xl mx-auto">
                        Miles de profesionales confían en SEDIMCORP para su certificación
                    </p>
                </div>

                <div className="max-w-3xl mx-auto">
                    <Card className="bg-gray-500/80 backdrop-blur-md border border-white/10 shadow-2xl">
                        <div className="p-8 text-center">
                            <div className="flex justify-center mb-4">
                                <Avatar
                                    src={current.image}
                                    name={current.name}
                                    size="xl"
                                />
                            </div>
                            <div className="flex justify-center gap-1 mb-4">
                                {[...Array(5)].map((_, i) => (
                                    <Star
                                        key={i}
                                        className={`w-5 h-5 ${i < current.rating ? 'text-yellow-400 fill-current' : 'text-white/30'
                                            }`}
                                    />
                                ))}
                            </div>
                            <p className="text-lg mb-6 italic">"{current.content}"</p>
                            <div>
                                <p className="font-semibold text-lg">{current.name}</p>
                                <p className="text-white/70">{current.role}</p>
                            </div>
                        </div>
                    </Card>

                    <div className="flex justify-center gap-4 mt-6">
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={prev}
                            className="border-white text-white hover:bg-white hover:text-primary-600"
                            leftIcon={<ChevronLeft className="w-4 h-4" />}
                        />
                        <div className="flex gap-2">
                            {testimonials.map((_, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setCurrentIndex(idx)}
                                    className={`w-2 h-2 rounded-full transition-all ${idx === currentIndex ? 'bg-white w-6' : 'bg-white/50'
                                        }`}
                                />
                            ))}
                        </div>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={next}
                            className="border-white text-white hover:bg-white hover:text-primary-600"
                            rightIcon={<ChevronRight className="w-4 h-4" />}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

Testimonials.displayName = 'Testimonials';
