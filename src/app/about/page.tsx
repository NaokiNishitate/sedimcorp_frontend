import React from 'react';
import { Card, CardContent } from '@/components/ui/Card';
import { Shield, Target, Users, Award, Eye, TrendingUp, Sparkles } from 'lucide-react';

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
        <main className="min-h-screen">
            {/* Hero */}
            <div className="relative bg-gradient-to-br from-[#2c3c5f] via-[#3a4d6f] to-[#4375b9] text-white py-32 md:py-48 overflow-hidden">
                {/* Grid Pattern Background */}
                <div className="absolute inset-0 opacity-10">
                    <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                            <pattern
                                id="grid-about"
                                width="40"
                                height="40"
                                patternUnits="userSpaceOnUse"
                            >
                                <path
                                    d="M 40 0 L 0 0 0 40"
                                    fill="none"
                                    stroke="white"
                                    strokeWidth="0.5"
                                />
                            </pattern>
                        </defs>
                        <rect width="100%" height="100%" fill="url(#grid-about)" />
                    </svg>
                </div>

                {/* Blur Decorative Elements */}
                <div className="absolute top-10 right-0 w-80 h-80 bg-[#4375b9] rounded-full blur-[120px] opacity-20 animate-pulse-slow"></div>
                <div className="absolute bottom-10 left-0 w-80 h-80 bg-[#2c3c5f] rounded-full blur-[120px] opacity-20 animate-pulse-slow"></div>

                <div className="container-custom text-center relative z-10 animate-fade-in">
                    <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20 mb-8">
                        <Sparkles className="w-4 h-4 text-blue-300" />
                        <span className="text-sm font-medium tracking-widest uppercase">Nuestra Historia</span>
                    </div>
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-8 leading-tight tracking-tight">
                        Sobre <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-blue-200">SEDIMCORP</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-blue-100/80 max-w-3xl mx-auto leading-relaxed font-medium">
                        Liderando la transformación digital en la certificación profesional con excelencia académica e innovación tecnológica.
                    </p>
                </div>
            </div>

            {/* Misión y Visión */}
            <div className="py-24 bg-white">
                <div className="container-custom">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <div className="bg-gray-50 rounded-3xl p-10 hover:shadow-xl transition-all duration-300 border border-gray-100 group">
                            <div className="w-16 h-16 bg-navy-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-inner">
                                <Target className="w-8 h-8 text-navy-500" />
                            </div>
                            <h2 className="text-3xl font-bold text-navy-700 mb-4">Nuestra Misión</h2>
                            <p className="text-gray-600 text-lg leading-relaxed">
                                Brindar certificaciones digitales de alta calidad que impulsen el desarrollo profesional, garantizando autenticidad y seguridad en cada documento emitido a través de estándares internacionales.
                            </p>
                        </div>
                        <div className="bg-navy-700 rounded-3xl p-10 hover:shadow-xl transition-all duration-300 group text-white">
                            <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-inner backdrop-blur-sm">
                                <Eye className="w-8 h-8 text-blue-300" />
                            </div>
                            <h2 className="text-3xl font-bold mb-4">Nuestra Visión</h2>
                            <p className="text-blue-100/80 text-lg leading-relaxed">
                                Ser la plataforma líder en certificación digital en Latinoamérica, reconocida por la excelencia académica y la innovación tecnológica, empoderando a millones de profesionales.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Valores */}
            <div className="py-24 bg-gray-50">
                <div className="container-custom">
                    <div className="text-center mb-16 space-y-4">
                        <h2 className="text-4xl font-bold text-navy-700 tracking-tight">
                            Nuestros Valores
                        </h2>
                        <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                            Los pilares que sostienen nuestra cultura organizacional y guían nuestro camino.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {values.map((value, index) => {
                            const Icon = value.icon;
                            return (
                                <div key={index} className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-all border border-gray-100 group">
                                    <div className="w-12 h-12 bg-navy-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-navy-500 group-hover:text-white transition-all">
                                        <Icon className="w-6 h-6 text-navy-500 group-hover:text-white" />
                                    </div>
                                    <h3 className="text-xl font-bold text-navy-700 mb-2">
                                        {value.title}
                                    </h3>
                                    <p className="text-gray-600 leading-relaxed">{value.description}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Equipo */}
            <div className="py-24 bg-white">
                <div className="container-custom">
                    <div className="text-center mb-16 space-y-4">
                        <h2 className="text-4xl font-bold text-navy-700 tracking-tight">
                            Liderazgo y Experiencia
                        </h2>
                        <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                            Contamos con un equipo de profesionales comprometidos con la innovación educativa.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {team.map((member, index) => (
                            <div key={index} className="text-center group">
                                <div className="w-48 h-48 bg-gradient-ref rounded-3xl flex items-center justify-center mx-auto mb-6 text-white text-5xl font-bold shadow-xl rotate-3 group-hover:rotate-0 transition-all duration-500 overflow-hidden">
                                    {member.name.charAt(0)}
                                </div>
                                <h3 className="text-2xl font-bold text-navy-700 mb-1 group-hover:text-navy-500 transition-colors">
                                    {member.name}
                                </h3>
                                <p className="text-navy-500 font-semibold mb-4 tracking-wider uppercase text-xs">{member.role}</p>
                                <p className="text-gray-600 leading-relaxed">{member.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Estadísticas */}
            <div className="bg-navy-900 text-white py-20 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-500/20 via-transparent to-transparent"></div>
                </div>
                <div className="container-custom relative z-10">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
                        <div className="space-y-2">
                            <div className="text-5xl font-black text-white">5000+</div>
                            <div className="text-xs font-bold text-blue-300 uppercase tracking-widest">Emitidos</div>
                        </div>
                        <div className="space-y-2">
                            <div className="text-5xl font-black text-white">100+</div>
                            <div className="text-xs font-bold text-blue-300 uppercase tracking-widest">Cursos</div>
                        </div>
                        <div className="space-y-2">
                            <div className="text-5xl font-black text-white">3000+</div>
                            <div className="text-xs font-bold text-blue-300 uppercase tracking-widest">Alumnos</div>
                        </div>
                        <div className="space-y-2">
                            <div className="text-5xl font-black text-white">99%</div>
                            <div className="text-xs font-bold text-blue-300 uppercase tracking-widest">Excelencia</div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
