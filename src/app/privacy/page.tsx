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
            content: 'Utilizamos su información para procesar inscripciones, emitir certificados, comunicarnos sobre sus cursos, mejorar nuestros servicios y cumplir con obligaciones legales vigentes.'
        },
        {
            icon: Shield,
            title: 'Protección de datos',
            content: 'Implementamos medidas de seguridad técnicas y organizativas de última generación para proteger su información contra acceso no autorizado, alteración, divulgación o destrucción.'
        },
        {
            icon: FileText,
            title: 'Certificados digitales',
            content: 'Los certificados emitidos contienen información verificable públicamente a través del código QR. Solo la información estrictamente necesaria para la validación de autenticidad es pública.'
        },
        {
            icon: Mail,
            title: 'Comunicaciones',
            content: 'Podemos enviarle correos electrónicos relacionados con sus cursos, certificados, actualizaciones de la plataforma y, con su consentimiento expreso, información promocional de valor.'
        },
        {
            icon: Lock,
            title: 'Derechos del usuario',
            content: 'Usted tiene derecho inalienable a acceder, rectificar, cancelar u oponerse al tratamiento de sus datos personales. Puede ejercer estos derechos ARCO contactándonos directamente.'
        },
        {
            icon: Trash2,
            title: 'Retención de datos',
            content: 'Conservamos su información mientras su cuenta esté activa o según sea necesario para cumplir con obligaciones legales. En cualquier momento puede solicitar la eliminación definitiva de su cuenta.'
        },
        {
            icon: Globe,
            title: 'Transferencia internacional',
            content: 'Sus datos pueden ser procesados en servidores seguros ubicados en diferentes regiones, siempre bajo el estricto cumplimiento de las leyes de protección de datos internacionales.'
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
                        <Lock className="w-4 h-4 text-accent-400" />
                        <span className="text-xs font-black tracking-[0.3em] uppercase text-primary-50">Privacidad y Protección</span>
                    </div>
                    
                    <h1 className="text-6xl md:text-8xl lg:text-9xl font-black mb-10 leading-[0.85] tracking-tighter animate-slide-up uppercase">
                        Nuestra <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-300 via-white to-primary-200 dark:from-primary-400 dark:via-white dark:to-primary-600">Política</span>
                    </h1>
                    
                    <p className="text-2xl md:text-3xl text-primary-50/80 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed font-medium animate-fade-in delay-300">
                        Comprometidos con la protección absoluta de tu identidad digital y privacidad profesional en SEDIMCORP.
                    </p>
                </div>

                {/* Bottom transition */}
                <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-white dark:from-navy-950 to-transparent pointer-events-none"></div>
            </div>

            <div className="container-custom py-40 pb-40">
                <div className="max-w-5xl mx-auto -mt-32 relative z-20">
                    <Card className="rounded-[56px] shadow-2xl border-gray-100 dark:border-gray-800 bg-white dark:bg-navy-900 overflow-hidden transition-all duration-500 hover:shadow-primary-500/5">
                        <CardContent className="p-12 md:p-24">
                            <div className="prose prose-2xl max-w-none">
                                <p className="text-gray-500 dark:text-gray-400 font-medium text-3xl leading-relaxed mb-24 text-center italic">
                                    "En SEDIMCORP, la privacidad no es una opción, es un pilar fundamental de nuestra excelencia tecnológica."
                                </p>

                                <div className="space-y-32">
                                    {sections.map((section, index) => {
                                        const Icon = section.icon;
                                        return (
                                            <div key={index} className="group animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                                                <div className="flex flex-col md:flex-row gap-12">
                                                    <div className="w-20 h-20 bg-primary-50 dark:bg-gray-800 rounded-3xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-inner border border-white dark:border-gray-700">
                                                        <Icon className="w-10 h-10 text-primary-600 dark:text-primary-400" />
                                                    </div>
                                                    <div className="space-y-8">
                                                        <h2 className="text-4xl font-black text-navy-700 dark:text-white tracking-tight leading-none group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                                                            {section.title}
                                                        </h2>
                                                        <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed font-medium">
                                                            {section.content}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>

                                <div className="mt-32 pt-20 border-t border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-navy-950/50 -mx-12 md:-mx-24 p-12 md:p-24 transition-colors duration-500">
                                    <h3 className="text-3xl font-black text-navy-700 dark:text-white mb-8 tracking-tighter uppercase text-sm">Contacto de Privacidad</h3>
                                    <p className="text-gray-500 dark:text-gray-400 font-medium text-xl mb-16">
                                        Si tiene preguntas sobre esta política o desea ejercer sus derechos ARCO, puede contactar con nuestro oficial de privacidad:
                                    </p>
                                    
                                    <div className="grid md:grid-cols-2 gap-10">
                                        <div className="flex items-center gap-8 bg-white dark:bg-navy-900 p-10 rounded-[40px] shadow-xl border border-gray-100 dark:border-gray-800 hover:border-primary-500/30 transition-all group cursor-pointer">
                                            <div className="w-20 h-20 bg-primary-50 dark:bg-gray-800 rounded-3xl flex items-center justify-center text-primary-600 dark:text-primary-400 group-hover:scale-110 transition-transform shadow-lg">
                                                <Mail className="w-10 h-10" />
                                            </div>
                                            <div>
                                                <p className="text-[12px] text-gray-400 dark:text-gray-500 font-black uppercase tracking-[0.3em] mb-2">Email Oficial</p>
                                                <p className="text-navy-700 dark:text-white font-black text-xl tracking-tight">privacidad@sedimcorp.com</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-8 bg-white dark:bg-navy-900 p-10 rounded-[40px] shadow-xl border border-gray-100 dark:border-gray-800 hover:border-primary-500/30 transition-all group cursor-default">
                                            <div className="w-20 h-20 bg-primary-50 dark:bg-gray-800 rounded-3xl flex items-center justify-center text-primary-600 dark:text-primary-400 group-hover:scale-110 transition-transform shadow-lg">
                                                <Shield className="w-10 h-10" />
                                            </div>
                                            <div>
                                                <p className="text-[12px] text-gray-400 dark:text-gray-500 font-black uppercase tracking-[0.3em] mb-2">Seguridad</p>
                                                <p className="text-navy-700 dark:text-white font-black text-xl tracking-tight">Cifrado SSL Elite</p>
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
