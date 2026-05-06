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
            color: 'text-navy-500',
            bg: 'bg-navy-50',
        },
        {
            icon: Mail,
            title: 'Escríbenos',
            details: ['contacto@sedimcorp.com', 'soporte@sedimcorp.com'],
            color: 'text-blue-500',
            bg: 'bg-blue-50',
        },
        {
            icon: MapPin,
            title: 'Visítanos',
            details: ['Av. Larco 123', 'Trujillo, Perú'],
            color: 'text-navy-700',
            bg: 'bg-gray-100',
        },
        {
            icon: Clock,
            title: 'Horario',
            details: ['Lun - Vie: 9am - 6pm', 'Sáb: 9am - 1pm'],
            color: 'text-navy-500',
            bg: 'bg-navy-50',
        },
    ];

    const socialLinks = [
        { icon: FacebookIcon, href: 'https://facebook.com/sedimcorp', label: 'Facebook', color: 'bg-[#1877F2]' },
        { icon: TwitterIcon, href: 'https://twitter.com/sedimcorp', label: 'Twitter', color: 'bg-[#1DA1F2]' },
        { icon: LinkedinIcon, href: 'https://linkedin.com/company/sedimcorp', label: 'LinkedIn', color: 'bg-[#0A66C2]' },
        { icon: MessageCircle, href: 'https://wa.me/51999999999', label: 'WhatsApp', color: 'bg-[#25D366]' },
    ];

    if (submitted) {
        return (
            <main className="min-h-screen bg-white py-32">
                <div className="container-custom">
                    <div className="max-w-2xl mx-auto text-center space-y-8 animate-scale-up">
                        <div className="w-24 h-24 bg-navy-50 rounded-3xl flex items-center justify-center mx-auto shadow-inner">
                            <CheckCircle className="w-12 h-12 text-navy-500" />
                        </div>
                        <div className="space-y-4">
                            <h2 className="text-4xl font-bold text-navy-700">
                                ¡Mensaje Recibido!
                            </h2>
                            <p className="text-gray-600 text-lg leading-relaxed">
                                Gracias por contactarnos. Nuestro equipo revisará tu mensaje y te responderemos en las próximas 24 horas.
                            </p>
                        </div>
                        <Button 
                            variant="primary" 
                            size="lg"
                            className="bg-navy-700 hover:bg-navy-900 px-10 rounded-xl"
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
        <main className="min-h-screen bg-white">
            {/* Header - Consistent with other pages */}
            <div className="relative bg-gradient-to-br from-[#2c3c5f] via-[#3a4d6f] to-[#4375b9] text-white py-32 md:py-48 overflow-hidden">
                {/* Grid Pattern Background */}
                <div className="absolute inset-0 opacity-10 pointer-events-none">
                    <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                            <pattern id="grid-contact-dark" width="40" height="40" patternUnits="userSpaceOnUse">
                                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" />
                            </pattern>
                        </defs>
                        <rect width="100%" height="100%" fill="url(#grid-contact-dark)" />
                    </svg>
                </div>

                {/* Blur Decorative Elements */}
                <div className="absolute top-10 right-0 w-80 h-80 bg-[#4375b9] rounded-full blur-[120px] opacity-20 animate-pulse-slow"></div>
                <div className="absolute bottom-10 left-0 w-80 h-80 bg-[#2c3c5f] rounded-full blur-[120px] opacity-20 animate-pulse-slow"></div>

                <div className="container-custom text-center relative z-10">
                    <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20 mb-8 animate-fade-in">
                        <MessageCircle className="w-4 h-4 text-blue-300" />
                        <span className="text-xs font-black tracking-widest uppercase">Canales de Atención</span>
                    </div>
                    
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-8 leading-[0.9] tracking-tighter animate-slide-up">
                        Estamos para <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-blue-200">
                            Ayudarte
                        </span>
                    </h1>
                    
                    <p className="text-xl md:text-2xl text-blue-100/80 max-w-2xl mx-auto leading-relaxed font-medium animate-fade-in delay-200">
                        ¿Tienes dudas sobre un curso o certificado? Nuestro equipo de expertos está listo para atenderte.
                    </p>
                </div>
            </div>

            <div className="container-custom py-32 pb-32">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-20">
                    {/* Información de contacto */}
                    <div className="lg:col-span-1 space-y-10 -mt-16 relative z-20">
                        <div className="bg-white rounded-[40px] p-8 shadow-2xl border border-gray-100 space-y-10">
                            <div className="space-y-4">
                                <h2 className="text-2xl font-black text-navy-700 tracking-tighter">Nuestros Canales</h2>
                                <p className="text-gray-500 font-medium text-sm">Elige el medio que prefieras para comunicarte.</p>
                            </div>
                            
                            <div className="space-y-6">
                                {contactInfo.map((info, index) => {
                                    const Icon = info.icon;
                                    return (
                                        <div key={index} className="flex items-center gap-6 group">
                                            <div className={`w-14 h-14 ${info.bg} rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform shadow-sm border border-white`}>
                                                <Icon className={`w-7 h-7 ${info.color}`} />
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-navy-700 text-base">{info.title}</h3>
                                                {info.details.map((detail, i) => (
                                                    <p key={i} className="text-gray-500 font-medium text-xs">{detail}</p>
                                                ))}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Redes sociales */}
                        <div className="bg-navy-900 rounded-[40px] p-8 space-y-8 shadow-2xl relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                            
                            <h3 className="font-black text-white text-2xl tracking-tighter relative z-10 text-center">Síguenos</h3>
                            <div className="grid grid-cols-4 gap-4 relative z-10">
                                {socialLinks.map((social, index) => {
                                    const Icon = social.icon;
                                    return (
                                        <a
                                            key={index}
                                            href={social.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="w-full aspect-square bg-white/10 rounded-2xl flex items-center justify-center text-white hover:bg-white hover:text-navy-900 transition-all shadow-lg border border-white/5"
                                            aria-label={social.label}
                                        >
                                            <Icon className="w-6 h-6" />
                                        </a>
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    {/* Formulario de contacto */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-[40px] p-8 md:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-gray-100 relative overflow-hidden">
                            <h2 className="text-4xl font-black text-navy-700 mb-4 tracking-tighter">
                                Envíanos un mensaje
                            </h2>
                            <p className="text-gray-500 font-medium mb-10">Te responderemos en menos de 24 horas hábiles.</p>

                            <form onSubmit={handleSubmit} className="space-y-8">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-navy-700 ml-1">Tu Nombre</label>
                                        <Input
                                            placeholder="Juan Pérez"
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            error={errors.name}
                                            className="h-14 rounded-2xl border-gray-100 bg-gray-50/50 focus:bg-white focus:ring-blue-500 transition-all px-6"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-navy-700 ml-1">Tu Email</label>
                                        <Input
                                            type="email"
                                            placeholder="juan@ejemplo.com"
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            error={errors.email}
                                            className="h-14 rounded-2xl border-gray-100 bg-gray-50/50 focus:bg-white focus:ring-blue-500 transition-all px-6"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-navy-700 ml-1">Asunto de tu consulta</label>
                                    <Input
                                        placeholder="¿En qué podemos ayudarte?"
                                        value={formData.subject}
                                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                        error={errors.subject}
                                        className="h-14 rounded-2xl border-gray-100 bg-gray-50/50 focus:bg-white focus:ring-blue-500 transition-all px-6"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-navy-700 ml-1">
                                        Mensaje detallado
                                    </label>
                                    <textarea
                                        rows={6}
                                        className="w-full p-6 bg-gray-50/50 border border-gray-100 rounded-[24px] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white focus:border-transparent transition-all placeholder:text-gray-400 font-medium"
                                        placeholder="Escribe aquí tu mensaje..."
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    />
                                    {errors.message && (
                                        <p className="mt-2 text-sm text-red-500 font-medium ml-1">{errors.message}</p>
                                    )}
                                </div>

                                <Button
                                    type="submit"
                                    variant="primary"
                                    fullWidth
                                    isLoading={isSubmitting}
                                    className="bg-blue-600 hover:bg-blue-700 py-6 text-xl font-black rounded-2xl shadow-xl shadow-blue-500/20 transition-all hover:-translate-y-1"
                                    rightIcon={<Send className="w-6 h-6" />}
                                >
                                    Enviar Mensaje
                                </Button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mapa */}
            <div className="py-24 bg-gray-50">
                <div className="container-custom">
                    <div className="text-center mb-12 space-y-4">
                        <h2 className="text-3xl md:text-4xl font-bold text-navy-700">
                            Nuestra Ubicación Central
                        </h2>
                        <p className="text-gray-600">Ven a visitarnos en nuestras oficinas corporativas.</p>
                    </div>
                    <div className="rounded-3xl overflow-hidden shadow-2xl h-[500px] border-8 border-white">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3957.645091446111!2d-79.028660684239!3d-8.111142994113158!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x91ad3d4e2c2a5e8d%3A0x2b5e5b5b5b5b5b5b!2sTrujillo%2C%20Per%C3%BA!5e0!3m2!1ses!2spe!4v1700000000000!5m2!1ses!2spe"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Ubicación SEDIMCORP"
                        ></iframe>
                    </div>
                </div>
            </div>
        </main>
    );
}
