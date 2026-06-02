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
        <main className="min-h-screen bg-white dark:bg-navy-950 transition-colors duration-500">
            {/* Header - Estilo Unificado */}
            <div className="relative bg-navy-700 dark:bg-navy-950 text-white py-40 md:py-56 overflow-hidden transition-all duration-700">
                {/* Background Effects - Palette: Cyber Navy & Electric Blue */}
                <div className="absolute inset-0 z-0">
                    <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary-600/20 dark:bg-primary-500/10 rounded-full blur-[120px] animate-pulse-slow"></div>
                    <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-primary-400/20 dark:bg-navy-800/40 rounded-full blur-[120px] animate-pulse-slow"></div>
                    <div className="absolute inset-0 bg-[url('/images/grid-pattern.svg')] opacity-[0.03] dark:opacity-[0.07]"></div>
                </div>

                <div className="container-custom text-center relative z-10">
                    <div className="inline-flex items-center space-x-3 bg-white/10 dark:bg-primary-500/10 backdrop-blur-md px-6 py-2.5 rounded-full border border-white/20 mb-10 animate-fade-in shadow-xl transition-all duration-500">
                        <Shield className="w-4 h-4 text-accent-400" />
                        <span className="text-xs font-black tracking-[0.3em] uppercase text-primary-50">Legal y Seguridad</span>
                    </div>
                    
                    <h1 className="text-6xl md:text-8xl lg:text-9xl font-black mb-10 leading-[0.85] tracking-tighter animate-slide-up uppercase">
                        Términos y <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-300 via-white to-primary-200 dark:from-primary-400 dark:via-white dark:to-primary-600">Condiciones</span>
                    </h1>
                    
                    <p className="text-2xl md:text-3xl text-primary-100/80 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed font-medium animate-fade-in delay-300">
                        Última actualización: {new Date().toLocaleDateString('es-PE', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </p>
                </div>

                {/* Bottom transition */}
                <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-white dark:from-navy-950 to-transparent pointer-events-none"></div>
            </div>

            <div className="container-custom py-40 pb-40">
                <div className="max-w-5xl mx-auto -mt-32 relative z-20">
                    <Card className="rounded-[56px] shadow-2xl border-gray-100 dark:border-gray-800 bg-white dark:bg-navy-900 overflow-hidden transition-all duration-500">
                        <CardContent className="p-12 md:p-24">
                            <div className="prose prose-2xl max-w-none">
                                <div className="bg-primary-50 dark:bg-navy-950/50 p-12 rounded-[40px] border border-primary-100 dark:border-primary-900/30 mb-24 transition-colors">
                                    <p className="text-navy-700 dark:text-primary-200 font-black text-2xl leading-relaxed">
                                        Bienvenido a SEDIMCORP. Al utilizar nuestra plataforma, usted acepta cumplir con los siguientes términos. 
                                        Le recomendamos leer detenidamente este documento para una mejor experiencia profesional.
                                    </p>
                                </div>

                                <div className="space-y-32">
                                    {sections.map((section, index) => {
                                        const Icon = section.icon;
                                        return (
                                            <div key={index} className="group animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                                                <div className="flex flex-col md:flex-row items-start gap-12">
                                                    <div className="w-20 h-20 bg-gray-50 dark:bg-gray-800 rounded-3xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-inner border border-white dark:border-gray-700">
                                                        <Icon className="w-10 h-10 text-primary-500 dark:text-primary-400" />
                                                    </div>
                                                    <div className="space-y-8">
                                                        <h2 className="text-4xl font-black text-navy-700 dark:text-white tracking-tight leading-none group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                                                            {section.title}
                                                        </h2>
                                                        <p className="text-xl text-gray-500 dark:text-gray-400 leading-relaxed font-medium">
                                                            {section.content}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>

                                <div className="mt-32 pt-20 border-t border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-black/20 -mx-12 md:-mx-24 p-12 md:p-24 transition-colors duration-500">
                                    <h3 className="text-3xl font-black text-navy-700 dark:text-white mb-8 uppercase tracking-[0.3em] text-sm">¿Consultas Legales?</h3>
                                    <p className="text-gray-500 dark:text-gray-400 font-medium text-xl mb-12">
                                        Nuestro equipo legal está a su disposición para cualquier aclaración sobre estos términos y condiciones.
                                    </p>
                                    <div className="inline-flex items-center gap-6 bg-white dark:bg-navy-900 p-8 rounded-[32px] shadow-xl border border-gray-100 dark:border-gray-800 group hover:border-primary-500 transition-all cursor-pointer">
                                        <div className="w-16 h-16 bg-primary-500 dark:bg-primary-600 rounded-2xl flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform">
                                            <Mail className="w-8 h-8" />
                                        </div>
                                        <span className="text-navy-700 dark:text-white font-black text-2xl tracking-tighter">legal@sedimcorp.com</span>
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
