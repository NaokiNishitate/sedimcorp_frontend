'use client';

import React from 'react';
import { Button } from '@/components/ui/Button';
import { ArrowRight, Shield } from 'lucide-react';
import Link from 'next/link';

export const CTASection: React.FC = () => {
    return (
        <section className="py-20 bg-gradient-primary text-white">
            <div className="container-custom text-center">
                <div className="max-w-3xl mx-auto">
                    <div className="flex justify-center mb-6">
                        <div className="bg-white/20 rounded-full p-4">
                            <Shield className="w-12 h-12" />
                        </div>
                    </div>

                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        ¿Listo para certificar a tus profesionales?
                    </h2>

                    <p className="text-lg mb-8 text-white/80">
                        Únete a SEDIMCORP y descubre la forma más segura y eficiente de gestionar certificados digitales.
                        Miles de profesionales ya confían en nosotros.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href="/register">
                            <Button variant="primary" size="lg" className="bg-white text-primary-600 hover:bg-gray-100">
                                Comenzar ahora
                                <ArrowRight className="w-4 h-4 ml-2" />
                            </Button>
                        </Link>
                        <Link href="/contact">
                            <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-primary-600">
                                Contactar ventas
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
};

CTASection.displayName = 'CTASection';
