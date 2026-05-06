'use client';

import React from 'react';
import { Button } from '@/components/ui/Button';
import { ArrowRight, Shield } from 'lucide-react';
import Link from 'next/link';

export const CTASection: React.FC = () => {
    return (
        <section className="py-24 bg-white border-t border-navy-50">
            <div className="container-custom text-center">
                <div className="max-w-3xl mx-auto">
                    <div className="flex justify-center mb-8">
                        <div className="bg-primary-50 rounded-2xl p-4">
                            <Shield className="w-12 h-12 text-primary-600" />
                        </div>
                    </div>

                    <h2 className="text-3xl md:text-5xl font-bold mb-6 text-navy-900">
                        ¿Listo para certificar a tus profesionales?
                    </h2>

                    <p className="text-xl mb-10 text-navy-600">
                        Únete a SEDIMCORP y descubre la forma más segura y eficiente de gestionar certificados digitales.
                        Miles de profesionales ya confían en nuestra tecnología.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-6 justify-center">
                        <Link href="/register">
                            <Button variant="primary" size="lg" className="px-8 shadow-lg shadow-primary-500/20">
                                Comenzar ahora
                                <ArrowRight className="w-5 h-5 ml-2" />
                            </Button>
                        </Link>
                        <Link href="/contact">
                            <Button variant="outline" size="lg" className="border-navy-300 text-navy-800 hover:bg-navy-50 px-8">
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
