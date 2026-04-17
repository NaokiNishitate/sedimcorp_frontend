'use client';

import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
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
        <>
            <Navbar />
            <main className="min-h-screen bg-gray-50">
                <div className="bg-gradient-primary text-white py-16">
                    <div className="container-custom text-center">
                        <h1 className="text-4xl md:text-5xl font-bold mb-4">
                            Política de Privacidad
                        </h1>
                        <p className="text-lg text-white/80 max-w-2xl mx-auto">
                            Cómo protegemos y utilizamos tu información personal
                        </p>
                    </div>
                </div>

                <div className="container-custom py-12">
                    <div className="max-w-4xl mx-auto">
                        <Card>
                            <CardContent className="p-8">
                                <div className="prose prose-lg max-w-none">
                                    <p className="text-gray-600 mb-6">
                                        En SEDIMCORP, nos comprometemos a proteger su privacidad y sus datos personales.
                                        Esta política describe cómo recopilamos, utilizamos y protegemos su información.
                                    </p>

                                    {sections.map((section, index) => {
                                        const Icon = section.icon;
                                        return (
                                            <div key={index} className="mb-8 last:mb-0">
                                                <div className="flex items-center gap-3 mb-3">
                                                    <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                                                        <Icon className="w-5 h-5 text-primary-600" />
                                                    </div>
                                                    <h2 className="text-xl font-semibold text-gray-900">
                                                        {section.title}
                                                    </h2>
                                                </div>
                                                <p className="text-gray-600 ml-13">
                                                    {section.content}
                                                </p>
                                            </div>
                                        );
                                    })}

                                    <div className="mt-8 pt-6 border-t border-gray-200">
                                        <h3 className="text-lg font-semibold text-gray-900 mb-3">
                                            Contacto
                                        </h3>
                                        <p className="text-gray-600">
                                            Si tiene preguntas sobre esta política de privacidad, puede contactarnos en:
                                        </p>
                                        <ul className="mt-2 space-y-1 text-gray-600">
                                            <li>Email: <strong>privacidad@sedimcorp.com</strong></li>
                                            <li>Teléfono: <strong>(044) 123456</strong></li>
                                            <li>Dirección: <strong>Av. Principal 123, Trujillo - Perú</strong></li>
                                        </ul>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
