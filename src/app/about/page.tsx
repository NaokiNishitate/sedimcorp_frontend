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
        <main className="min-h-screen bg-white dark:bg-navy-950 transition-colors duration-500">
            {/* Hero - Estilo Unificado */}
            <div className="relative bg-navy-700 dark:bg-navy-950 text-white py-40 md:py-56 overflow-hidden transition-all duration-700">
                {/* Background Effects - Palette: Cyber Navy & Electric Blue */}
                <div className="absolute inset-0 z-0">
                    <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary-600/20 dark:bg-primary-500/10 rounded-full blur-[120px] animate-pulse-slow"></div>
                    <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-primary-400/20 dark:bg-navy-800/40 rounded-full blur-[120px] animate-pulse-slow"></div>
                    <div className="absolute inset-0 bg-[url('/images/grid-pattern.svg')] opacity-[0.03] dark:opacity-[0.07]"></div>
                </div>

                <div className="container-custom text-center relative z-10">
                    <div className="inline-flex items-center space-x-3 bg-white/10 dark:bg-primary-500/10 backdrop-blur-md px-6 py-2.5 rounded-full border border-white/20 mb-10 animate-fade-in shadow-xl transition-all duration-500">
                        <Sparkles className="w-4 h-4 text-accent-500 dark:text-accent-400" />
                        <span className="text-xs font-black tracking-[0.3em] uppercase text-primary-50">Nuestra Historia</span>
                    </div>
                    
                    <h1 className="text-6xl md:text-8xl lg:text-9xl font-black mb-10 leading-[0.85] tracking-tighter animate-slide-up uppercase">
                        CONSTRUYENDO <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-300 via-white to-primary-200 dark:from-primary-400 dark:via-white dark:to-primary-600">EL FUTURO</span>
                    </h1>
                    
                    <p className="text-2xl md:text-3xl text-primary-50/80 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed font-medium animate-fade-in delay-300">
                        Liderando la transformación digital en la certificación profesional con excelencia académica e innovación tecnológica de clase mundial.
                    </p>
                </div>

                {/* Bottom transition */}
                <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-white dark:from-navy-950 to-transparent pointer-events-none"></div>
            </div>

            {/* Misión y Visión */}
            <div className="py-40 bg-white dark:bg-navy-950 transition-colors duration-500">
                <div className="container-custom">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
                        {/* Misión */}
                        <div className="group relative bg-gray-50 dark:bg-navy-900/40 rounded-[56px] p-12 lg:p-20 border border-gray-100 dark:border-gray-800/50 hover:border-primary-300 dark:hover:border-primary-700/50 transition-all duration-500 hover:shadow-2xl">
                            <div className="absolute top-0 right-0 w-48 h-48 bg-primary-500/5 rounded-full blur-3xl group-hover:bg-primary-500/10 transition-colors"></div>
                            
                            <div className="w-24 h-24 bg-white dark:bg-navy-800 rounded-[32px] flex items-center justify-center mb-12 shadow-xl group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500 border border-gray-100 dark:border-gray-700">
                                <Target className="w-12 h-12 text-primary-600 dark:text-primary-400" />
                            </div>
                            
                            <h2 className="text-5xl font-black text-navy-700 dark:text-white mb-8 tracking-tight">Nuestra Misión</h2>
                            <p className="text-2xl text-gray-500 dark:text-gray-400 leading-relaxed font-medium">
                                Brindar certificaciones digitales de alta calidad que impulsen el desarrollo profesional, garantizando autenticidad y seguridad en cada documento emitido.
                            </p>
                        </div>

                        {/* Visión */}
                        <div className="group relative bg-navy-700 dark:bg-navy-800/60 rounded-[56px] p-12 lg:p-20 border border-transparent dark:border-gray-700 hover:shadow-2xl transition-all duration-500 overflow-hidden">
                            <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-primary-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                            
                            <div className="w-24 h-24 bg-white/10 backdrop-blur-md rounded-[32px] flex items-center justify-center mb-12 shadow-xl group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-500 border border-white/10">
                                <Eye className="w-12 h-12 text-primary-300" />
                            </div>
                            
                            <h2 className="text-5xl font-black text-white mb-8 tracking-tight">Nuestra Visión</h2>
                            <p className="text-2xl text-primary-100/80 dark:text-gray-300 leading-relaxed font-medium">
                                Ser la plataforma líder en certificación digital en Latinoamérica, reconocida por la excelencia académica y la innovación tecnológica ininterrumpida.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Valores - Palette: Clean Blue & White */}
            <div className="py-40 bg-gray-50 dark:bg-navy-900/30 transition-colors duration-500 border-y border-gray-100 dark:border-gray-800/50">
                <div className="container-custom">
                    <div className="text-center mb-24 space-y-8">
                        <div className="inline-block px-6 py-2 bg-primary-100 dark:bg-primary-900/40 text-primary-700 dark:text-primary-300 rounded-2xl text-xs font-black tracking-[0.2em] uppercase border border-primary-200 dark:border-primary-800/30">
                            Cultura Institucional
                        </div>
                        <h2 className="text-6xl md:text-8xl font-black text-navy-700 dark:text-white tracking-tighter leading-[0.85]">
                            VALORES QUE <br />
                            <span className="text-primary-500 uppercase">NOS DEFINEN</span>
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-14">
                        {values.map((value, index) => {
                            const Icon = value.icon;
                            return (
                                <div key={index} className="group bg-white dark:bg-navy-950 rounded-[48px] p-12 shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100 dark:border-gray-800 relative overflow-hidden">
                                    <div className="absolute inset-0 bg-gradient-to-br from-primary-50 dark:from-primary-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                    
                                    <div className="relative z-10">
                                        <div className="w-16 h-16 bg-gray-50 dark:bg-navy-800 rounded-2xl flex items-center justify-center mb-10 group-hover:bg-primary-500 transition-all duration-500 shadow-inner group-hover:shadow-primary-500/40 group-hover:scale-110 group-hover:rotate-6">
                                            <Icon className="w-8 h-8 text-primary-600 dark:text-primary-400 group-hover:text-white transition-colors" />
                                        </div>
                                        <h3 className="text-3xl font-black text-navy-700 dark:text-white mb-6 tracking-tight group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                                            {value.title}
                                        </h3>
                                        <p className="text-xl text-gray-500 dark:text-gray-400 font-medium leading-relaxed transition-colors">
                                            {value.description}
                                        </p>
                                    </div>
                                    
                                    {/* Accent line on hover */}
                                    <div className="absolute bottom-0 left-12 right-12 h-1.5 bg-primary-500 rounded-t-full scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Equipo - Palette: Soft Grays & Deep Navys */}
            <div className="py-40 bg-white dark:bg-navy-950 transition-colors duration-500">
                <div className="container-custom">
                    <div className="text-center mb-32 space-y-8">
                        <h2 className="text-6xl font-black text-navy-700 dark:text-white tracking-tighter">
                            LIDERAZGO Y EXPERIENCIA
                        </h2>
                        <p className="text-2xl text-gray-500 dark:text-gray-400 max-w-3xl mx-auto font-medium transition-colors leading-relaxed">
                            Contamos con un equipo de profesionales comprometidos con la innovación educativa y la seguridad digital.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-20 lg:gap-32">
                        {team.map((member, index) => (
                            <div key={index} className="text-center group animate-fade-in" style={{ animationDelay: `${index * 150}ms` }}>
                                <div className="relative w-72 h-72 mx-auto mb-12">
                                    <div className="absolute inset-0 bg-primary-600 dark:bg-primary-500 rounded-[56px] rotate-6 group-hover:rotate-12 transition-transform duration-500 opacity-20"></div>
                                    <div className="absolute inset-0 bg-navy-700 dark:bg-navy-800 rounded-[56px] -rotate-3 group-hover:rotate-0 transition-transform duration-500 shadow-2xl overflow-hidden flex items-center justify-center text-white text-8xl font-black border-4 border-white dark:border-gray-700">
                                        {member.name.charAt(0)}
                                    </div>
                                </div>
                                <h3 className="text-4xl font-black text-navy-700 dark:text-white mb-3 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                                    {member.name}
                                </h3>
                                <p className="text-primary-500 dark:text-primary-400 font-black mb-8 tracking-[0.2em] uppercase text-sm">{member.role}</p>
                                <p className="text-xl text-gray-500 dark:text-gray-400 leading-relaxed font-medium transition-colors px-6">{member.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Footer Statistics - Palette: Contrast Navy & White */}
            <div className="bg-navy-900 dark:bg-black text-white py-32 relative overflow-hidden transition-colors duration-500 border-t border-white/5 dark:border-gray-800">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary-600/10 via-transparent to-transparent opacity-50"></div>
                
                <div className="container-custom relative z-10">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-16 md:gap-12 text-center">
                        <div className="space-y-6 group">
                            <div className="text-7xl font-black tracking-tighter text-white group-hover:text-primary-400 transition-colors">5000+</div>
                            <div className="text-sm font-black text-primary-300 dark:text-accent-400 uppercase tracking-[0.4em]">Emitidos</div>
                        </div>
                        <div className="space-y-6 group">
                            <div className="text-7xl font-black tracking-tighter text-white group-hover:text-primary-400 transition-colors">100+</div>
                            <div className="text-sm font-black text-primary-300 dark:text-accent-400 uppercase tracking-[0.4em]">Cursos</div>
                        </div>
                        <div className="space-y-6 group">
                            <div className="text-7xl font-black tracking-tighter text-white group-hover:text-primary-400 transition-colors">3000+</div>
                            <div className="text-sm font-black text-primary-300 dark:text-accent-400 uppercase tracking-[0.4em]">Alumnos</div>
                        </div>
                        <div className="space-y-6 group">
                            <div className="text-7xl font-black tracking-tighter text-white group-hover:text-primary-400 transition-colors">99%</div>
                            <div className="text-sm font-black text-primary-300 dark:text-accent-400 uppercase tracking-[0.4em]">Excelencia</div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
