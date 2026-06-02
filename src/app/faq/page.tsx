'use client';

import React, { useState } from 'react';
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
        <main className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
            {/* Header */}
            <div className="relative bg-gradient-to-br from-[#2c3c5f] via-[#3a4d6f] to-[#4375b9] text-white py-24 md:py-32 overflow-hidden">
                {/* Grid Pattern Background */}
                <div className="absolute inset-0 opacity-10">
                    <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                            <pattern
                                id="grid-faq"
                                width="40"
                                height="40"
                                patternUnits="userSpaceOnUse"
                            >
                                <path
                                    d="M 40 0 L 0 0 0 40"
                                    fill="none"
                                    stroke="white"
                                    strokeWidth="0.5"
                                />
                            </pattern>
                        </defs>
                        <rect width="100%" height="100%" fill="url(#grid-faq)" />
                    </svg>
                </div>

                <div className="container-custom text-center relative z-10">
                    <h1 className="text-4xl md:text-6xl font-black mb-6 tracking-tight">
                        Preguntas <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-blue-200">Frecuentes</span>
                    </h1>
                    <p className="text-xl text-white/80 max-w-2xl mx-auto font-medium">
                        Encuentra respuestas a las preguntas más comunes sobre nuestra plataforma
                    </p>
                </div>
            </div>

            <div className="container-custom py-16">
                <div className="max-w-3xl mx-auto">
                    {/* Búsqueda */}
                    <div className="mb-10">
                        <div className="relative group">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
                            <Input
                                placeholder="Buscar pregunta..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-12 py-6 text-lg rounded-2xl border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 focus:ring-blue-500 shadow-sm transition-all"
                            />
                        </div>
                    </div>

                    {/* Categorías */}
                    <div className="flex flex-wrap gap-3 mb-12">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                className={`px-6 py-2.5 rounded-xl text-sm font-bold tracking-wider uppercase transition-all ${selectedCategory === cat
                                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20'
                                        : 'bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 border border-gray-100 dark:border-gray-800'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    {/* FAQs */}
                    <div className="space-y-6">
                        {filteredFaqs.length === 0 ? (
                            <div className="text-center py-20 bg-white dark:bg-gray-900 rounded-[32px] border border-gray-100 dark:border-gray-800">
                                <p className="text-gray-500 dark:text-gray-400 font-medium">No se encontraron preguntas que coincidan con tu búsqueda.</p>
                            </div>
                        ) : (
                            filteredFaqs.map((faq) => (
                                <Card key={faq.id} className="overflow-hidden rounded-3xl border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm hover:shadow-md transition-all">
                                    <button
                                        onClick={() => toggleFAQ(faq.id)}
                                        className="w-full text-left p-6 md:p-8 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors flex justify-between items-center group"
                                    >
                                        <div className="flex items-center gap-4 pr-4">
                                            <div className="w-12 h-12 bg-blue-50 dark:bg-gray-800 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform shadow-inner border border-transparent dark:border-gray-700">
                                                <div className="text-blue-600 dark:text-blue-400">
                                                    {faq.icon}
                                                </div>
                                            </div>
                                            <span className="font-bold text-navy-700 dark:text-white text-lg tracking-tight">{faq.question}</span>
                                        </div>
                                        {activeId === faq.id ? (
                                            <ChevronUp className="w-6 h-6 text-blue-600 dark:text-blue-400 flex-shrink-0" />
                                        ) : (
                                            <ChevronDown className="w-6 h-6 text-gray-400 flex-shrink-0" />
                                        )}
                                    </button>
                                    {activeId === faq.id && (
                                        <div className="px-6 md:px-8 pb-8 pt-0 animate-fade-in">
                                            <div className="pl-16">
                                                <p className="text-gray-600 dark:text-gray-400 leading-relaxed font-medium text-lg">
                                                    {faq.answer}
                                                </p>
                                            </div>
                                        </div>
                                    )}
                                </Card>
                            ))
                        )}
                    </div>

                    {/* Contacto adicional */}
                    <div className="mt-20 text-center p-12 bg-navy-50/50 dark:bg-gray-900/50 rounded-[40px] border border-dashed border-navy-200 dark:border-gray-800">
                        <p className="text-gray-600 dark:text-gray-400 mb-6 font-medium text-lg">
                            ¿Aún tienes dudas? Estamos aquí para ayudarte.
                        </p>
                        <a 
                            href="/contact" 
                            className="inline-flex items-center gap-2 bg-navy-700 dark:bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-navy-900 dark:hover:bg-blue-700 transition-all shadow-xl shadow-navy-900/10"
                        >
                            Contáctanos directamente
                            <span className="text-xl">→</span>
                        </a>
                    </div>
                </div>
            </div>
        </main>
    );
}
