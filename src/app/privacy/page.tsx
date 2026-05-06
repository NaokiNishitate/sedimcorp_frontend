import React from 'react';
import { Card, CardContent } from '@/components/ui/Card';
import { Shield, Database, Eye, FileText, Mail, Lock, Trash2, Globe } from 'lucide-react';

export default function PrivacyPage() {
    const sections = [
        {
            icon: Database,
            title: 'Información que recopilamos',
            content: 'Recopilamos información personal como nombre, correo electrónico, número de documento, teléfono, dirección, así como información académica relacionada con los cursos y certificados obtenidos.'
        },
        {
            icon: Eye,
            title: 'Uso de la información',
            content: 'Utilizamos su información para procesar inscripciones, emitir certificados, comunicarnos sobre sus cursos, mejorar nuestros servicios y cumplir con obligaciones legales.'
        },
        {
            icon: Shield,
            title: 'Protección de datos',
            content: 'Implementamos medidas de seguridad técnicas y organizativas para proteger su información contra acceso no autorizado, alteración, divulgación o destrucción.'
        },
        {
            icon: FileText,
            title: 'Certificados digitales',
            content: 'Los certificados emitidos contienen información verificable públicamente a través del código QR. Solo la información necesaria para la validación es pública.'
        },
        {
            icon: Mail,
            title: 'Comunicaciones',
            content: 'Podemos enviarle correos electrónicos relacionados con sus cursos, certificados, actualizaciones de la plataforma y, con su consentimiento, información promocional.'
        },
        {
            icon: Lock,
            title: 'Derechos del usuario',
            content: 'Usted tiene derecho a acceder, rectificar, cancelar u oponerse al tratamiento de sus datos personales. Puede ejercer estos derechos contactándonos.'
        },
        {
            icon: Trash2,
            title: 'Retención de datos',
            content: 'Conservamos su información mientras su cuenta esté activa o según sea necesario para cumplir con obligaciones legales. Puede solicitar la eliminación de su cuenta.'
        },
        {
            icon: Globe,
            title: 'Transferencia internacional',
            content: 'Sus datos pueden ser procesados en servidores ubicados en diferentes países, siempre cumpliendo con las leyes de protección de datos aplicables.'
        }
    ];

    return (
        <main className="min-h-screen bg-white">
            {/* Header - Consistent with other pages */}
            <div className="relative bg-gradient-to-br from-[#2c3c5f] via-[#3a4d6f] to-[#4375b9] text-white py-32 md:py-48 overflow-hidden">
                {/* Grid Pattern Background */}
                <div className="absolute inset-0 opacity-10 pointer-events-none">
                    <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                            <pattern id="grid-privacy" width="40" height="40" patternUnits="userSpaceOnUse">
                                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" />
                            </pattern>
                        </defs>
                        <rect width="100%" height="100%" fill="url(#grid-privacy)" />
                    </svg>
                </div>

                {/* Blur Decorative Elements */}
                <div className="absolute top-10 right-0 w-80 h-80 bg-[#4375b9] rounded-full blur-[120px] opacity-20 animate-pulse-slow"></div>
                <div className="absolute bottom-10 left-0 w-80 h-80 bg-[#2c3c5f] rounded-full blur-[120px] opacity-20 animate-pulse-slow"></div>

                <div className="container-custom text-center relative z-10">
                    <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20 mb-8 animate-fade-in">
                        <Lock className="w-4 h-4 text-blue-300" />
                        <span className="text-xs font-black tracking-widest uppercase text-blue-200">Privacidad y Protección</span>
                    </div>
                    
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-8 leading-[0.9] tracking-tighter animate-slide-up">
                        Política de <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-blue-200">
                            Privacidad
                        </span>
                    </h1>
                    
                    <p className="text-xl md:text-2xl text-blue-100/80 max-w-2xl mx-auto leading-relaxed font-medium animate-fade-in delay-200">
                        Cómo protegemos y utilizamos tu información personal en SEDIMCORP
                    </p>
                </div>
            </div>

            <div className="container-custom py-32 pb-32">
                <div className="max-w-4xl mx-auto -mt-16 relative z-20">
                    <Card className="rounded-[40px] shadow-2xl border-gray-100 overflow-hidden">
                        <CardContent className="p-10 md:p-16">
                            <div className="prose prose-lg max-w-none">
                                <p className="text-gray-500 font-medium text-xl leading-relaxed mb-12">
                                    En SEDIMCORP, nos comprometemos a proteger su privacidad y sus datos personales.
                                    Esta política describe detalladamente cómo recopilamos, utilizamos y custodiamos su información.
                                </p>

                                <div className="space-y-16">
                                    {sections.map((section, index) => {
                                        const Icon = section.icon;
                                        return (
                                            <div key={index} className="group animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                                                <div className="flex items-start gap-6">
                                                    <div className="w-14 h-14 bg-navy-50 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform shadow-sm border border-white">
                                                        <Icon className="w-7 h-7 text-navy-500" />
                                                    </div>
                                                    <div className="space-y-4">
                                                        <h2 className="text-2xl font-black text-navy-700 tracking-tighter">
                                                            {section.title}
                                                        </h2>
                                                        <p className="text-gray-600 leading-relaxed font-medium">
                                                            {section.content}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>

                                <div className="mt-16 pt-10 border-t border-gray-100 bg-navy-50/50 -mx-10 md:-mx-16 p-10 md:p-16">
                                    <h3 className="text-2xl font-black text-navy-700 mb-6 tracking-tighter uppercase">Contacto de Privacidad</h3>
                                    <p className="text-gray-600 font-medium mb-8">
                                        Si tiene preguntas sobre esta política o desea ejercer sus derechos ARCO, puede contactarnos en:
                                    </p>
                                    
                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div className="flex items-center gap-4 bg-white p-6 rounded-[24px] shadow-sm border border-gray-100">
                                            <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
                                                <Mail className="w-6 h-6" />
                                            </div>
                                            <div>
                                                <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">Email</p>
                                                <p className="text-navy-700 font-bold">privacidad@sedimcorp.com</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-4 bg-white p-6 rounded-[24px] shadow-sm border border-gray-100">
                                            <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
                                                <Lock className="w-6 h-6" />
                                            </div>
                                            <div>
                                                <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">Seguridad</p>
                                                <p className="text-navy-700 font-bold">Protocolo SSL Activo</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </main>
    );
}
