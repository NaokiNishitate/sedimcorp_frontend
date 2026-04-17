'use client';

import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Card, CardContent } from '@/components/ui/Card';
import { Shield, Target, Users, Award, Eye, TrendingUp } from 'lucide-react';

const values = [
    {
        icon: Shield,
        title: 'Integridad',
        description: 'Actuamos con honestidad y transparencia en cada certificación.',
    },
    {
        icon: Target,
        title: 'Excelencia',
        description: 'Buscamos la más alta calidad en nuestros cursos y certificados.',
    },
    {
        icon: Users,
        title: 'Compromiso',
        description: 'Nos dedicamos al éxito profesional de nuestros alumnos.',
    },
    {
        icon: Award,
        title: 'Innovación',
        description: 'Utilizamos tecnología de punta para certificaciones digitales.',
    },
    {
        icon: Eye,
        title: 'Visión',
        description: 'Ser líderes en certificación digital para profesionales.',
    },
    {
        icon: TrendingUp,
        title: 'Crecimiento',
        description: 'Impulsamos el desarrollo profesional continuo.',
    },
];

const team = [
    {
        name: 'Juan Pérez',
        role: 'CEO & Fundador',
        image: null,
        description: 'Ingeniero Civil con más de 15 años de experiencia.',
    },
    {
        name: 'María García',
        role: 'Directora Académica',
        image: null,
        description: 'Especialista en capacitación y desarrollo profesional.',
    },
    {
        name: 'Carlos López',
        role: 'CTO',
        image: null,
        description: 'Experto en tecnologías de certificación digital.',
    },
];

export default function AboutPage() {
    return (
        <>
            <Navbar />
            <main className="min-h-screen">
                {/* Hero */}
                <div className="bg-gradient-primary text-white py-20">
                    <div className="container-custom text-center">
                        <h1 className="text-4xl md:text-5xl font-bold mb-4">
                            Sobre SEDIMCORP
                        </h1>
                        <p className="text-lg text-white/80 max-w-2xl mx-auto">
                            Somos una empresa dedicada a la certificación profesional,
                            ofreciendo cursos de alta calidad y certificados digitales seguros.
                        </p>
                    </div>
                </div>

                {/* Misión y Visión */}
                <div className="py-16 bg-white">
                    <div className="container-custom">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <Card variant="elevated" className="text-center p-8">
                                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Target className="w-8 h-8 text-primary-600" />
                                </div>
                                <h2 className="text-2xl font-bold text-gray-900 mb-4">Misión</h2>
                                <p className="text-gray-600">
                                    Brindar certificaciones digitales de alta calidad que impulsen
                                    el desarrollo profesional, garantizando autenticidad y seguridad
                                    en cada documento emitido.
                                </p>
                            </Card>
                            <Card variant="elevated" className="text-center p-8">
                                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Eye className="w-8 h-8 text-primary-600" />
                                </div>
                                <h2 className="text-2xl font-bold text-gray-900 mb-4">Visión</h2>
                                <p className="text-gray-600">
                                    Ser la plataforma líder en certificación digital en Latinoamérica,
                                    reconocida por la excelencia académica y la innovación tecnológica.
                                </p>
                            </Card>
                        </div>
                    </div>
                </div>

                {/* Valores */}
                <div className="py-16 bg-gray-50">
                    <div className="container-custom">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl font-bold text-gray-900 mb-4">
                                Nuestros Valores
                            </h2>
                            <p className="text-gray-600 max-w-2xl mx-auto">
                                Los principios que guían nuestro trabajo y nos impulsan a mejorar cada día
                            </p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {values.map((value, index) => {
                                const Icon = value.icon;
                                return (
                                    <Card key={index} className="text-center p-6">
                                        <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                            <Icon className="w-6 h-6 text-primary-600" />
                                        </div>
                                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                            {value.title}
                                        </h3>
                                        <p className="text-gray-600 text-sm">{value.description}</p>
                                    </Card>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Equipo */}
                <div className="py-16 bg-white">
                    <div className="container-custom">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl font-bold text-gray-900 mb-4">
                                Nuestro Equipo
                            </h2>
                            <p className="text-gray-600 max-w-2xl mx-auto">
                                Profesionales comprometidos con tu éxito profesional
                            </p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {team.map((member, index) => (
                                <Card key={index} className="text-center p-6">
                                    <div className="w-32 h-32 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4 text-white text-4xl font-bold">
                                        {member.name.charAt(0)}
                                    </div>
                                    <h3 className="text-xl font-semibold text-gray-900 mb-1">
                                        {member.name}
                                    </h3>
                                    <p className="text-primary-600 text-sm mb-3">{member.role}</p>
                                    <p className="text-gray-600 text-sm">{member.description}</p>
                                </Card>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Estadísticas */}
                <div className="bg-gradient-primary text-white py-16">
                    <div className="container-custom">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                            <div>
                                <div className="text-4xl font-bold mb-2">5000+</div>
                                <div className="text-sm opacity-90">Certificados Emitidos</div>
                            </div>
                            <div>
                                <div className="text-4xl font-bold mb-2">100+</div>
                                <div className="text-sm opacity-90">Cursos Disponibles</div>
                            </div>
                            <div>
                                <div className="text-4xl font-bold mb-2">3000+</div>
                                <div className="text-sm opacity-90">Profesionales Certificados</div>
                            </div>
                            <div>
                                <div className="text-4xl font-bold mb-2">99%</div>
                                <div className="text-sm opacity-90">Satisfacción</div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
