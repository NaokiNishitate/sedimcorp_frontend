import React from 'react';
import { Card, CardContent } from '@/components/ui/Card';
import { Shield, FileText, Lock, CreditCard, Users, AlertCircle, Mail } from 'lucide-react';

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
        <main className="min-h-screen bg-white">
            {/* Header - Consistent with other pages */}
            <div className="relative bg-gradient-to-br from-[#2c3c5f] via-[#3a4d6f] to-[#4375b9] text-white py-32 md:py-48 overflow-hidden">
                {/* Grid Pattern Background */}
                <div className="absolute inset-0 opacity-10 pointer-events-none">
                    <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                            <pattern id="grid-terms" width="40" height="40" patternUnits="userSpaceOnUse">
                                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" />
                            </pattern>
                        </defs>
                        <rect width="100%" height="100%" fill="url(#grid-terms)" />
                    </svg>
                </div>

                {/* Blur Decorative Elements */}
                <div className="absolute top-10 right-0 w-80 h-80 bg-[#4375b9] rounded-full blur-[120px] opacity-20 animate-pulse-slow"></div>
                <div className="absolute bottom-10 left-0 w-80 h-80 bg-[#2c3c5f] rounded-full blur-[120px] opacity-20 animate-pulse-slow"></div>

                <div className="container-custom text-center relative z-10">
                    <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20 mb-8 animate-fade-in">
                        <Shield className="w-4 h-4 text-blue-300" />
                        <span className="text-xs font-black tracking-widest uppercase text-blue-200">Legal y Seguridad</span>
                    </div>
                    
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-8 leading-[0.9] tracking-tighter animate-slide-up">
                        Términos y <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-blue-200">
                            Condiciones
                        </span>
                    </h1>
                    
                    <p className="text-xl md:text-2xl text-blue-100/80 max-w-2xl mx-auto leading-relaxed font-medium animate-fade-in delay-200">
                        Última actualización: {new Date().toLocaleDateString('es-PE')}
                    </p>
                </div>
            </div>

            <div className="container-custom py-32 pb-32">
                <div className="max-w-4xl mx-auto -mt-16 relative z-20">
                    <Card className="rounded-[40px] shadow-2xl border-gray-100 overflow-hidden">
                        <CardContent className="p-10 md:p-16">
                            <div className="prose prose-lg max-w-none">
                                <p className="text-gray-500 font-medium text-xl leading-relaxed mb-12">
                                    Bienvenido a SEDIMCORP. Al utilizar nuestra plataforma de certificación digital,
                                    usted acepta cumplir con los siguientes términos y condiciones. Le recomendamos leer
                                    detenidamente este documento antes de utilizar nuestros servicios.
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
                                    <h3 className="text-xl font-black text-navy-700 mb-4 uppercase tracking-wider">¿Tienes dudas legales?</h3>
                                    <p className="text-gray-600 font-medium">
                                        Para cualquier consulta sobre estos términos, nuestro equipo legal está a tu disposición en:
                                    </p>
                                    <div className="mt-6 flex items-center gap-3 text-navy-700 font-bold bg-white p-4 rounded-2xl shadow-sm border border-gray-100 w-fit">
                                        <Mail className="w-5 h-5 text-blue-500" />
                                        <span>legal@sedimcorp.com</span>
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
