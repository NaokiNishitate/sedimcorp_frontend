'use client';

import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle, MessageCircle } from 'lucide-react';
import toast from 'react-hot-toast';

// Iconos de marcas personalizados en SVG
const FacebookIcon = ({ className }: { className?: string }) => (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
    </svg>
);

const TwitterIcon = ({ className }: { className?: string }) => (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
    </svg>
);

const LinkedinIcon = ({ className }: { className?: string }) => (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" />
    </svg>
);

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
    });
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const validateForm = () => {
        const newErrors: Record<string, string> = {};
        if (!formData.name) newErrors.name = 'El nombre es requerido';
        if (!formData.email) newErrors.email = 'El email es requerido';
        else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email inválido';
        if (!formData.subject) newErrors.subject = 'El asunto es requerido';
        if (!formData.message) newErrors.message = 'El mensaje es requerido';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!validateForm()) return;

        setIsSubmitting(true);

        // Simular envío a API
        setTimeout(() => {
            setIsSubmitting(false);
            setSubmitted(true);
            toast.success('Mensaje enviado correctamente');
            setFormData({ name: '', email: '', subject: '', message: '' });
        }, 1500);
    };

    const contactInfo = [
        {
            icon: Phone,
            title: 'Llámanos',
            details: ['+51 987 654 321', '(044) 123456'],
        },
        {
            icon: Mail,
            title: 'Escríbenos',
            details: ['contacto@sedimcorp.com', 'soporte@sedimcorp.com'],
        },
        {
            icon: MapPin,
            title: 'Visítanos',
            details: ['Av. Larco 123', 'Trujillo, Perú'],
        },
        {
            icon: Clock,
            title: 'Horario',
            details: ['Lun - Vie: 9am - 6pm', 'Sáb: 9am - 1pm'],
        },
    ];

    const socialLinks = [
        { icon: FacebookIcon, href: 'https://facebook.com/sedimcorp', label: 'Facebook' },
        { icon: TwitterIcon, href: 'https://twitter.com/sedimcorp', label: 'Twitter' },
        { icon: LinkedinIcon, href: 'https://linkedin.com/company/sedimcorp', label: 'LinkedIn' },
        { icon: MessageCircle, href: 'https://wa.me/51999999999', label: 'WhatsApp' },
    ];

    if (submitted) {
        return (
            <main className="min-h-screen bg-white dark:bg-navy-950 py-40 transition-colors duration-500">
                <div className="container-custom">
                    <div className="max-w-2xl mx-auto text-center space-y-10 animate-scale-up">
                        <div className="w-32 h-32 bg-primary-50 dark:bg-navy-900 rounded-[40px] flex items-center justify-center mx-auto shadow-inner border border-transparent dark:border-gray-800">
                            <CheckCircle className="w-16 h-16 text-primary-500 dark:text-primary-400" />
                        </div>
                        <div className="space-y-6">
                            <h2 className="text-5xl font-black text-navy-700 dark:text-white tracking-tighter uppercase">
                                ¡Mensaje Recibido!
                            </h2>
                            <p className="text-xl text-gray-500 dark:text-gray-400 leading-relaxed font-medium">
                                Gracias por contactarnos. Nuestro equipo revisará tu mensaje y te responderemos en las próximas 24 horas hábiles.
                            </p>
                        </div>
                        <Button 
                            variant="primary" 
                            size="lg"
                            className="bg-primary-500 dark:bg-primary-600 hover:bg-primary-600 dark:hover:bg-primary-700 px-14 py-8 text-xl font-black rounded-3xl transition-all duration-300 shadow-2xl shadow-primary-500/30"
                            onClick={() => setSubmitted(false)}
                        >
                            Volver a escribir
                        </Button>
                    </div>
                </div>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-white dark:bg-navy-950 transition-colors duration-500">
            {/* Header - Matching Hero Style */}
            <div className="relative bg-navy-700 dark:bg-navy-950 text-white py-40 md:py-56 overflow-hidden transition-all duration-700">
                {/* Background Effects - Palette: Cyber Navy & Electric Blue */}
                <div className="absolute inset-0 z-0">
                    <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary-600/20 dark:bg-primary-500/10 rounded-full blur-[120px] animate-pulse-slow"></div>
                    <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-primary-400/20 dark:bg-navy-800/40 rounded-full blur-[120px] animate-pulse-slow"></div>
                    <div className="absolute inset-0 bg-[url('/images/grid-pattern.svg')] opacity-[0.03] dark:opacity-[0.07]"></div>
                </div>

                <div className="container-custom text-center relative z-10">
                    <div className="inline-flex items-center space-x-3 bg-white/10 dark:bg-primary-500/10 backdrop-blur-md px-6 py-2.5 rounded-full border border-white/20 mb-10 animate-fade-in shadow-xl transition-all duration-500">
                        <MessageCircle className="w-4 h-4 text-accent-400" />
                        <span className="text-xs font-black tracking-[0.2em] uppercase text-primary-50">Canales de Atención</span>
                    </div>
                    
                    <h1 className="text-6xl md:text-8xl lg:text-9xl font-black mb-10 leading-[0.85] tracking-tighter animate-slide-up">
                        ESTAMOS <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-primary-200 dark:from-white dark:to-primary-300 uppercase">para ayudarte</span>
                    </h1>
                    
                    <p className="text-2xl md:text-3xl text-primary-50/80 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed font-medium animate-fade-in delay-300">
                        ¿Tienes dudas sobre un curso o certificado? Nuestro equipo de expertos está listo para atenderte con la mayor celeridad.
                    </p>
                </div>

                {/* Bottom transition */}
                <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-white dark:from-navy-950 to-transparent pointer-events-none"></div>
            </div>

            <div className="container-custom py-40 pb-40">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 lg:gap-24">
                    {/* Información de contacto - Palette: Soft Contrast */}
                    <div className="lg:col-span-1 space-y-12 -mt-32 relative z-20">
                        <div className="bg-white dark:bg-navy-900 rounded-[56px] p-12 shadow-2xl border border-gray-100 dark:border-gray-800 space-y-14 transition-all duration-500">
                            <div className="space-y-6">
                                <h2 className="text-4xl font-black text-navy-700 dark:text-white tracking-tighter">Nuestros Canales</h2>
                                <p className="text-xl text-gray-500 dark:text-gray-400 font-medium">Elige el medio que prefieras para comunicarte con nosotros.</p>
                            </div>
                            
                            <div className="space-y-10">
                                {contactInfo.map((info, index) => {
                                    const Icon = info.icon;
                                    return (
                                        <div key={index} className="flex items-center gap-8 group">
                                            <div className={`w-20 h-20 bg-gray-50 dark:bg-gray-800 rounded-3xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-inner border border-white dark:border-gray-700`}>
                                                <Icon className="w-10 h-10 text-primary-500 dark:text-primary-400 group-hover:text-primary-600 transition-colors" />
                                            </div>
                                            <div>
                                                <h3 className="font-black text-navy-700 dark:text-white text-xl tracking-tight mb-2">{info.title}</h3>
                                                {info.details.map((detail, i) => (
                                                    <p key={i} className="text-gray-500 dark:text-gray-400 font-medium text-base">{detail}</p>
                                                ))}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Redes sociales - Palette: High Impact Navy */}
                        <div className="bg-navy-700 dark:bg-black rounded-[56px] p-12 space-y-12 shadow-2xl relative overflow-hidden group border border-transparent dark:border-gray-800 transition-all duration-500">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/20 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2"></div>
                            
                            <h3 className="font-black text-white text-4xl tracking-tighter relative z-10">Síguenos</h3>
                            <div className="grid grid-cols-4 gap-5 relative z-10">
                                {socialLinks.map((social, index) => {
                                    const Icon = social.icon;
                                    return (
                                        <a
                                            key={index}
                                            href={social.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="w-full aspect-square bg-white/10 dark:bg-navy-900 rounded-[28px] flex items-center justify-center text-white hover:bg-white hover:text-navy-900 dark:hover:bg-primary-500 transition-all duration-500 shadow-lg border border-white/5 dark:border-gray-700 hover:-translate-y-2"
                                            aria-label={social.label}
                                        >
                                            <Icon className="w-8 h-8" />
                                        </a>
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    {/* Formulario de contacto - Palette: Professional Clean */}
                    <div className="lg:col-span-2">
                        <div className="bg-white dark:bg-navy-900 rounded-[56px] p-12 md:p-20 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.08)] dark:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.4)] border border-gray-100 dark:border-gray-800 relative overflow-hidden transition-all duration-500">
                            <div className="absolute top-0 left-0 w-3 h-full bg-primary-500"></div>
                            
                            <h2 className="text-6xl font-black text-navy-700 dark:text-white mb-8 tracking-tighter uppercase">
                                Envíanos un <br />
                                <span className="text-primary-500">mensaje</span>
                            </h2>
                            <p className="text-xl text-gray-500 dark:text-gray-400 font-medium mb-16">Te responderemos en menos de 24 horas hábiles.</p>

                            <form onSubmit={handleSubmit} className="space-y-12">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                                    <div className="space-y-4">
                                        <label className="text-xs font-black text-navy-700 dark:text-gray-300 ml-2 uppercase tracking-[0.3em]">Tu Nombre</label>
                                        <Input
                                            placeholder="Ej. Juan Pérez"
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            error={errors.name}
                                            className="h-20 rounded-[28px] border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-navy-950 focus:bg-white dark:focus:bg-navy-950 focus:ring-primary-500 transition-all px-10 text-xl font-medium"
                                        />
                                    </div>
                                    <div className="space-y-4">
                                        <label className="text-xs font-black text-navy-700 dark:text-gray-300 ml-2 uppercase tracking-[0.3em]">Tu Email</label>
                                        <Input
                                            type="email"
                                            placeholder="juan@ejemplo.com"
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            error={errors.email}
                                            className="h-20 rounded-[28px] border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-navy-950 focus:bg-white dark:focus:bg-navy-950 focus:ring-primary-500 transition-all px-10 text-xl font-medium"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <label className="text-xs font-black text-navy-700 dark:text-gray-300 ml-2 uppercase tracking-[0.3em]">Asunto de tu consulta</label>
                                    <Input
                                        placeholder="¿En qué podemos ayudarte?"
                                        value={formData.subject}
                                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                        error={errors.subject}
                                        className="h-20 rounded-[28px] border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-navy-950 focus:bg-white dark:focus:bg-navy-950 focus:ring-primary-500 transition-all px-10 text-xl font-medium"
                                    />
                                </div>

                                <div className="space-y-4">
                                    <label className="text-xs font-black text-navy-700 dark:text-gray-300 ml-2 uppercase tracking-[0.3em]">
                                        Mensaje detallado
                                    </label>
                                    <textarea
                                        rows={7}
                                        className="w-full p-10 bg-gray-50/50 dark:bg-navy-950 border border-gray-100 dark:border-gray-800 rounded-[32px] focus:outline-none focus:ring-2 focus:ring-primary-500 focus:bg-white dark:focus:bg-navy-950 focus:border-transparent transition-all placeholder:text-gray-400 font-medium text-gray-900 dark:text-gray-100 text-xl"
                                        placeholder="Escribe aquí tu mensaje..."
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    />
                                    {errors.message && (
                                        <p className="mt-3 text-sm text-red-500 font-bold ml-2">{errors.message}</p>
                                    )}
                                </div>

                                <Button
                                    type="submit"
                                    variant="primary"
                                    fullWidth
                                    isLoading={isSubmitting}
                                    className="bg-primary-500 dark:bg-primary-600 hover:bg-primary-600 dark:hover:bg-primary-700 py-10 text-3xl font-black rounded-[32px] shadow-2xl shadow-primary-500/30 transition-all hover:-translate-y-2 active:scale-95"
                                    rightIcon={<Send className="w-10 h-10 ml-4" />}
                                >
                                    Enviar Mensaje
                                </Button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mapa - Palette: Soft Ambient Gray */}
            <div className="py-40 bg-gray-50 dark:bg-navy-900/50 transition-colors duration-500 border-t border-gray-100 dark:border-gray-800">
                <div className="container-custom">
                    <div className="text-center mb-24 space-y-6">
                        <h2 className="text-5xl md:text-6xl font-black text-navy-700 dark:text-white tracking-tighter uppercase">
                            Nuestra Ubicación
                        </h2>
                        <p className="text-2xl text-gray-500 dark:text-gray-400 font-medium max-w-2xl mx-auto">Ven a visitarnos en nuestras oficinas corporativas y conoce a nuestro equipo.</p>
                    </div>
                    <div className="rounded-[56px] overflow-hidden shadow-2xl h-[600px] border-[12px] border-white dark:border-navy-800 transition-all duration-500 hover:shadow-primary-500/10">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3957.645091446111!2d-79.028660684239!3d-8.111142994113158!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x91ad3d4e2c2a5e8d%3A0x2b5e5b5b5b5b5b5b!2sTrujillo%2C%20Per%C3%BA!5e0!3m2!1ses!2spe!4v1700000000000!5m2!1ses!2spe"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Ubicación SEDIMCORP"
                            className="dark:invert dark:hue-rotate-180 dark:opacity-80"
                        ></iframe>
                    </div>
                </div>
            </div>
        </main>
    );
}
