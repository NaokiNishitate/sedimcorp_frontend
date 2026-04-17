'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Card, CardContent } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Alert } from '@/components/ui/Alert';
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
            title: 'Teléfono',
            details: ['(044) 123456', '+51 999 999 999'],
            color: 'text-blue-600',
            bg: 'bg-blue-100',
        },
        {
            icon: Mail,
            title: 'Email',
            details: ['info@sedimcorp.com', 'soporte@sedimcorp.com'],
            color: 'text-green-600',
            bg: 'bg-green-100',
        },
        {
            icon: MapPin,
            title: 'Dirección',
            details: ['Av. Principal 123', 'Trujillo - Perú'],
            color: 'text-red-600',
            bg: 'bg-red-100',
        },
        {
            icon: Clock,
            title: 'Horario de atención',
            details: ['Lun - Vie: 9:00 - 18:00', 'Sáb: 9:00 - 13:00'],
            color: 'text-purple-600',
            bg: 'bg-purple-100',
        },
    ];

    const socialLinks = [
        { icon: FacebookIcon, href: 'https://facebook.com/sedimcorp', label: 'Facebook', color: 'bg-blue-600' },
        { icon: TwitterIcon, href: 'https://twitter.com/sedimcorp', label: 'Twitter', color: 'bg-sky-500' },
        { icon: LinkedinIcon, href: 'https://linkedin.com/company/sedimcorp', label: 'LinkedIn', color: 'bg-blue-700' },
        { icon: MessageCircle, href: 'https://wa.me/51999999999', label: 'WhatsApp', color: 'bg-green-500' },
    ];

    if (submitted) {
        return (
            <>
                <Navbar />
                <main className="min-h-screen bg-gray-50 py-20">
                    <div className="container-custom">
                        <Card className="max-w-2xl mx-auto text-center p-8 animate-scale-up">
                            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <CheckCircle className="w-10 h-10 text-green-600" />
                            </div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-2">
                                ¡Mensaje enviado!
                            </h2>
                            <p className="text-gray-600 mb-6">
                                Gracias por contactarnos. Te responderemos a la brevedad.
                            </p>
                            <Button variant="primary" onClick={() => setSubmitted(false)}>
                                Enviar otro mensaje
                            </Button>
                        </Card>
                    </div>
                </main>
                <Footer />
            </>
        );
    }

    return (
        <>
            <Navbar />
            <main className="min-h-screen bg-gray-50">
                {/* Header */}
                <div className="bg-gradient-primary text-white py-16">
                    <div className="container-custom text-center">
                        <h1 className="text-4xl md:text-5xl font-bold mb-4">
                            Contáctanos
                        </h1>
                        <p className="text-lg text-white/80 max-w-2xl mx-auto">
                            Estamos aquí para ayudarte. Envíanos un mensaje y te responderemos lo antes posible.
                        </p>
                    </div>
                </div>

                <div className="container-custom py-12">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Información de contacto */}
                        <div className="lg:col-span-1 space-y-6">
                            {contactInfo.map((info, index) => {
                                const Icon = info.icon;
                                return (
                                    <Card key={index} variant="elevated" className="overflow-hidden">
                                        <CardContent className="p-6">
                                            <div className="flex items-start gap-4">
                                                <div className={`w-12 h-12 ${info.bg} rounded-full flex items-center justify-center flex-shrink-0`}>
                                                    <Icon className={`w-6 h-6 ${info.color}`} />
                                                </div>
                                                <div>
                                                    <h3 className="font-semibold text-gray-900 mb-2">{info.title}</h3>
                                                    {info.details.map((detail, i) => (
                                                        <p key={i} className="text-gray-600 text-sm">{detail}</p>
                                                    ))}
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                );
                            })}

                            {/* Redes sociales */}
                            <Card>
                                <CardContent className="p-6">
                                    <h3 className="font-semibold text-gray-900 mb-4">Síguenos en redes</h3>
                                    <div className="flex gap-3">
                                        {socialLinks.map((social, index) => {
                                            const Icon = social.icon;
                                            return (
                                                <a
                                                    key={index}
                                                    href={social.href}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className={`w-10 h-10 ${social.color} rounded-full flex items-center justify-center text-white hover:opacity-80 transition-opacity`}
                                                    aria-label={social.label}
                                                >
                                                    <Icon className="w-5 h-5" />
                                                </a>
                                            );
                                        })}
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Formulario de contacto */}
                        <div className="lg:col-span-2">
                            <Card variant="elevated">
                                <CardContent className="p-8">
                                    <h2 className="text-2xl font-bold text-gray-900 mb-6">
                                        Envíanos un mensaje
                                    </h2>

                                    <form onSubmit={handleSubmit} className="space-y-5">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                            <Input
                                                label="Nombre completo"
                                                placeholder="Juan Pérez"
                                                value={formData.name}
                                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                error={errors.name}
                                            />
                                            <Input
                                                label="Correo electrónico"
                                                type="email"
                                                placeholder="juan@ejemplo.com"
                                                value={formData.email}
                                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                error={errors.email}
                                            />
                                        </div>

                                        <Input
                                            label="Asunto"
                                            placeholder="¿En qué podemos ayudarte?"
                                            value={formData.subject}
                                            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                            error={errors.subject}
                                        />

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                                Mensaje
                                            </label>
                                            <textarea
                                                rows={5}
                                                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                                                placeholder="Escribe tu mensaje aquí..."
                                                value={formData.message}
                                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                            />
                                            {errors.message && (
                                                <p className="mt-1 text-sm text-red-500">{errors.message}</p>
                                            )}
                                        </div>

                                        <Button
                                            type="submit"
                                            variant="primary"
                                            fullWidth
                                            isLoading={isSubmitting}
                                            leftIcon={<Send className="w-4 h-4" />}
                                        >
                                            Enviar mensaje
                                        </Button>
                                    </form>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </div>

                {/* Mapa */}
                <div className="py-12 bg-white">
                    <div className="container-custom">
                        <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">
                            Nuestra ubicación
                        </h2>
                        <div className="rounded-xl overflow-hidden shadow-lg h-96">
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
            <Footer />
        </>
    );
}
