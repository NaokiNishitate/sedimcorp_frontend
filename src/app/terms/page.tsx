'use client';

import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Card, CardContent } from '@/components/ui/Card';
import { Shield, FileText, Lock, CreditCard, Users, AlertCircle } from 'lucide-react';

export default function TermsPage() {
    const sections = [
        {
            icon: Shield,
            title: 'Aceptación de términos',
            content: 'Al acceder y utilizar la plataforma SEDIMCORP, usted acepta cumplir con estos términos y condiciones. Si no está de acuerdo con alguna parte de estos términos, no debe utilizar nuestros servicios.'
        },
        {
            icon: FileText,
            title: 'Certificados digitales',
            content: 'Los certificados emitidos a través de nuestra plataforma son documentos digitales que acreditan la participación y culminación satisfactoria de los cursos. Cada certificado cuenta con un código QR único y un hash de validación que garantiza su autenticidad.'
        },
        {
            icon: Lock,
            title: 'Privacidad y datos personales',
            content: 'La información personal proporcionada durante el registro y la inscripción a cursos será tratada de acuerdo con nuestra Política de Privacidad. Nos comprometemos a proteger sus datos y a no compartirlos con terceros sin su consentimiento.'
        },
        {
            icon: CreditCard,
            title: 'Pagos y reembolsos',
            content: 'Los pagos realizados a través de la plataforma son procesados por pasarelas de pago seguras. Una vez completada la inscripción, no se realizan reembolsos a menos que el curso sea cancelado por SEDIMCORP.'
        },
        {
            icon: Users,
            title: 'Conducta del usuario',
            content: 'Los usuarios se comprometen a utilizar la plataforma de manera responsable, respetando los derechos de otros usuarios y absteniéndose de realizar actividades fraudulentas o que violen las leyes aplicables.'
        },
        {
            icon: AlertCircle,
            title: 'Modificaciones',
            content: 'SEDIMCORP se reserva el derecho de modificar estos términos en cualquier momento. Las modificaciones entrarán en vigor inmediatamente después de su publicación en la plataforma.'
        }
    ];

    return (
        <>
            <Navbar />
            <main className="min-h-screen bg-gray-50">
                <div className="bg-gradient-primary text-white py-16">
                    <div className="container-custom text-center">
                        <h1 className="text-4xl md:text-5xl font-bold mb-4">
                            Términos y Condiciones
                        </h1>
                        <p className="text-lg text-white/80 max-w-2xl mx-auto">
                            Última actualización: {new Date().toLocaleDateString('es-PE')}
                        </p>
                    </div>
                </div>

                <div className="container-custom py-12">
                    <div className="max-w-4xl mx-auto">
                        <Card>
                            <CardContent className="p-8">
                                <div className="prose prose-lg max-w-none">
                                    <p className="text-gray-600 mb-6">
                                        Bienvenido a SEDIMCORP. Al utilizar nuestra plataforma de certificación digital,
                                        usted acepta cumplir con los siguientes términos y condiciones. Le recomendamos leer
                                        detenidamente este documento antes de utilizar nuestros servicios.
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
                                        <p className="text-sm text-gray-500">
                                            Para cualquier consulta sobre estos términos, contáctenos a través de nuestro
                                            correo electrónico: <strong>legal@sedimcorp.com</strong>
                                        </p>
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
