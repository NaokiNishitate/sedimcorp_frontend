'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Card, CardContent } from '@/components/ui/Card';
import { ChevronDown, ChevronUp, Search, FileText, QrCode, CreditCard, User, Award, Clock } from 'lucide-react';
import { Input } from '@/components/ui/Input';

interface FAQItem {
    id: number;
    question: string;
    answer: string;
    category: string;
    icon: React.ReactNode;
}

const faqs: FAQItem[] = [
    {
        id: 1,
        category: 'General',
        icon: <FileText className="w-5 h-5" />,
        question: '¿Qué es SEDIMCORP?',
        answer: 'SEDIMCORP es una plataforma de certificación digital que ofrece cursos especializados y emite certificados digitales con código QR único para validación en línea.'
    },
    {
        id: 2,
        category: 'General',
        icon: <User className="w-5 h-5" />,
        question: '¿Cómo me registro en la plataforma?',
        answer: 'Puedes registrarte haciendo clic en el botón "Registrarse" en la página principal. Debes completar el formulario con tus datos personales y crear una contraseña segura.'
    },
    {
        id: 3,
        category: 'Cursos',
        icon: <Award className="w-5 h-5" />,
        question: '¿Cómo me inscribo en un curso?',
        answer: 'Selecciona el curso de tu interés, haz clic en "Ver detalles" y luego en "Inscribirme ahora". Completa el proceso de pago y recibirás la confirmación por correo.'
    },
    {
        id: 4,
        category: 'Cursos',
        icon: <Clock className="w-5 h-5" />,
        question: '¿Cuánto tiempo tengo para completar un curso?',
        answer: 'El tiempo para completar un curso varía según cada programa. Generalmente, tienes acceso al contenido durante el período establecido en la descripción del curso, más un tiempo adicional para la descarga de materiales.'
    },
    {
        id: 5,
        category: 'Certificados',
        icon: <FileText className="w-5 h-5" />,
        question: '¿Cómo obtengo mi certificado?',
        answer: 'Al completar satisfactoriamente un curso (cumpliendo con los requisitos de aprobación), el certificado se generará automáticamente y estará disponible en tu perfil para descarga.'
    },
    {
        id: 6,
        category: 'Certificados',
        icon: <QrCode className="w-5 h-5" />,
        question: '¿Cómo valido un certificado?',
        answer: 'Puedes validar un certificado ingresando su código único en la sección "Validar Certificado" de nuestro sitio web o escaneando el código QR que aparece en el documento.'
    },
    {
        id: 7,
        category: 'Pagos',
        icon: <CreditCard className="w-5 h-5" />,
        question: '¿Qué métodos de pago aceptan?',
        answer: 'Aceptamos Yape, Plin, tarjetas de crédito/débito a través de Izipay, y transferencias bancarias. Todos los métodos son seguros y procesados por pasarelas certificadas.'
    },
    {
        id: 8,
        category: 'Pagos',
        icon: <CreditCard className="w-5 h-5" />,
        question: '¿Cómo solicito un reembolso?',
        answer: 'Los reembolsos solo proceden en casos de cancelación del curso por parte de SEDIMCORP o error en el monto cobrado. Para solicitar un reembolso, contacta a nuestro soporte dentro de los 7 días posteriores al pago.'
    },
    {
        id: 9,
        category: 'Técnico',
        icon: <FileText className="w-5 h-5" />,
        question: '¿Qué navegadores son compatibles?',
        answer: 'La plataforma es compatible con las versiones actualizadas de Chrome, Firefox, Safari y Edge. Recomendamos mantener tu navegador actualizado para una mejor experiencia.'
    },
    {
        id: 10,
        category: 'Técnico',
        icon: <FileText className="w-5 h-5" />,
        question: '¿Puedo acceder desde mi celular?',
        answer: 'Sí, nuestra plataforma es completamente responsive y se adapta a dispositivos móviles. Puedes acceder desde cualquier smartphone o tablet con conexión a internet.'
    }
];

const categories = ['Todos', 'General', 'Cursos', 'Certificados', 'Pagos', 'Técnico'];

export default function FAQPage() {
    const [activeId, setActiveId] = useState<number | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('Todos');

    const toggleFAQ = (id: number) => {
        setActiveId(activeId === id ? null : id);
    };

    const filteredFaqs = faqs.filter(faq => {
        const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
            faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory === 'Todos' || faq.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <>
            <Navbar />
            <main className="min-h-screen bg-gray-50">
                {/* Header */}
                <div className="bg-gradient-primary text-white py-16">
                    <div className="container-custom text-center">
                        <h1 className="text-4xl md:text-5xl font-bold mb-4">
                            Preguntas Frecuentes
                        </h1>
                        <p className="text-lg text-white/80 max-w-2xl mx-auto">
                            Encuentra respuestas a las preguntas más comunes sobre nuestra plataforma
                        </p>
                    </div>
                </div>

                <div className="container-custom py-12">
                    <div className="max-w-3xl mx-auto">
                        {/* Búsqueda */}
                        <div className="mb-8">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                <Input
                                    placeholder="Buscar pregunta..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="pl-10 py-3 text-lg"
                                />
                            </div>
                        </div>

                        {/* Categorías */}
                        <div className="flex flex-wrap gap-2 mb-8">
                            {categories.map((cat) => (
                                <button
                                    key={cat}
                                    onClick={() => setSelectedCategory(cat)}
                                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${selectedCategory === cat
                                            ? 'bg-primary-500 text-white'
                                            : 'bg-white text-gray-600 hover:bg-gray-100'
                                        }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>

                        {/* FAQs */}
                        <div className="space-y-4">
                            {filteredFaqs.length === 0 ? (
                                <div className="text-center py-12">
                                    <p className="text-gray-500">No se encontraron preguntas</p>
                                </div>
                            ) : (
                                filteredFaqs.map((faq) => (
                                    <Card key={faq.id} variant="bordered" className="overflow-hidden">
                                        <button
                                            onClick={() => toggleFAQ(faq.id)}
                                            className="w-full text-left p-5 hover:bg-gray-50 transition-colors flex justify-between items-center"
                                        >
                                            <div className="flex items-center gap-3 pr-4">
                                                <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                                                    {faq.icon}
                                                </div>
                                                <span className="font-medium text-gray-900">{faq.question}</span>
                                            </div>
                                            {activeId === faq.id ? (
                                                <ChevronUp className="w-5 h-5 text-gray-400 flex-shrink-0" />
                                            ) : (
                                                <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                                            )}
                                        </button>
                                        {activeId === faq.id && (
                                            <div className="px-5 pb-5 pt-0 border-t border-gray-100">
                                                <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                                            </div>
                                        )}
                                    </Card>
                                ))
                            )}
                        </div>

                        {/* Contacto adicional */}
                        <div className="mt-12 text-center">
                            <p className="text-gray-600 mb-4">
                                ¿No encontraste lo que buscabas?
                            </p>
                            <a href="/contact" className="text-primary-600 hover:text-primary-700 font-medium">
                                Contáctanos directamente →
                            </a>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
