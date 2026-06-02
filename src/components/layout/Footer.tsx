'use client';

import React from 'react';
import Link from 'next/link';
import { Mail, Phone, MapPin } from 'lucide-react';
import { ThemeToggle } from '@/components/ui/ThemeToggle';

// Iconos de marcas personalizados en SVG
const FacebookIcon = ({ className }: { className?: string }) => (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
    </svg>
);

const InstagramIcon = ({ className }: { className?: string }) => (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16.36a4.198 4.198 0 110-8.396 4.198 4.198 0 010 8.396zm5.34-10.43a1.114 1.114 0 112.228 0 1.114 1.114 0 01-2.228 0z" clipRule="evenodd" />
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

const footerLinks = {
    empresa: [
        { href: '/about', label: 'Acerca de' },
        { href: '/contact', label: 'Contacto' },
        { href: '/terms', label: 'Términos y Condiciones' },
        { href: '/privacy', label: 'Política de Privacidad' },
    ],
    cursos: [
        { href: '/courses', label: 'Todos los Cursos' },
        { href: '/courses?category=ingenieria-civil', label: 'Ingeniería Civil' },
        { href: '/courses?category=ingenieria-industrial', label: 'Ingeniería Industrial' },
        { href: '/courses?category=contabilidad', label: 'Contabilidad' },
    ],
    soporte: [
        { href: '/faq', label: 'Preguntas Frecuentes' },
        { href: '/validate', label: 'Validar Certificado' },
        { href: '/contact', label: 'Soporte Técnico' },
        { href: '/blog', label: 'Blog' },
    ],
};

const socialLinks = [
    { icon: FacebookIcon, href: 'https://facebook.com/sedimcorp', label: 'Facebook' },
    { icon: TwitterIcon, href: 'https://twitter.com/sedimcorp', label: 'Twitter' },
    { icon: LinkedinIcon, href: 'https://linkedin.com/company/sedimcorp', label: 'LinkedIn' },
    { icon: InstagramIcon, href: 'https://instagram.com/sedimcorp', label: 'Instagram' },
];

export const Footer: React.FC = () => {
    return (
        <footer className="bg-navy-800 dark:bg-black text-white transition-colors duration-300 border-t border-white/5 dark:border-gray-800">
            <div className="container-custom py-20">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
                    {/* Logo y descripción */}
                    <div className="space-y-8">
                        <div className="flex items-center gap-4 group cursor-pointer">
                            <img
                                src="/images/logo.png"
                                alt="SEDIMCORP Logo"
                                className="h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-110"
                            />
                            <span className="font-black text-3xl tracking-tighter">SEDIMCORP</span>
                        </div>
                        <p className="text-primary-100/60 dark:text-gray-400 text-base leading-relaxed max-w-xs">
                            Transformando la educación y certificación profesional con soluciones digitales seguras e innovadoras de clase mundial.
                        </p>
                        <div className="flex items-center gap-5">
                            {socialLinks.map((social) => {
                                const Icon = social.icon;
                                return (
                                    <a
                                        key={social.label}
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-12 h-12 bg-white/5 dark:bg-gray-800 rounded-2xl flex items-center justify-center hover:bg-primary-500 dark:hover:bg-primary-600 transition-all duration-300 border border-white/10 dark:border-gray-800 hover:-translate-y-1"
                                        aria-label={social.label}
                                    >
                                        <Icon className="w-6 h-6" />
                                    </a>
                                );
                            })}
                            <div className="ml-2 border-l border-white/10 dark:border-gray-800 pl-5">
                                <ThemeToggle />
                            </div>
                        </div>
                    </div>

                    {/* Enlaces - Empresa */}
                    <div>
                        <h3 className="font-black text-xl mb-8 text-white border-b border-white/10 dark:border-gray-800 pb-3 uppercase tracking-widest text-xs">Empresa</h3>
                        <ul className="space-y-4">
                            {footerLinks.empresa.map((link) => (
                                <li key={link.href}>
                                    <Link href={link.href} className="text-primary-100/60 dark:text-gray-400 hover:text-primary-400 transition-colors text-base flex items-center group">
                                        <span className="w-0 group-hover:w-3 h-0.5 bg-primary-500 dark:bg-primary-500 mr-0 group-hover:mr-3 transition-all"></span>
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Enlaces - Cursos */}
                    <div>
                        <h3 className="font-black text-xl mb-8 text-white border-b border-white/10 dark:border-gray-800 pb-3 uppercase tracking-widest text-xs">Nuestros Cursos</h3>
                        <ul className="space-y-4">
                            {footerLinks.cursos.map((link) => (
                                <li key={link.href}>
                                    <Link href={link.href} className="text-primary-100/60 dark:text-gray-400 hover:text-primary-400 transition-colors text-base flex items-center group">
                                        <span className="w-0 group-hover:w-3 h-0.5 bg-primary-500 dark:bg-primary-500 mr-0 group-hover:mr-3 transition-all"></span>
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contacto */}
                    <div>
                        <h3 className="font-black text-xl mb-8 text-white border-b border-white/10 dark:border-gray-800 pb-3 uppercase tracking-widest text-xs">Contáctanos</h3>
                        <ul className="space-y-5">
                            <li className="flex items-start gap-4 text-primary-100/60 dark:text-gray-400 text-base">
                                <div className="p-2.5 bg-white/5 dark:bg-gray-800 rounded-xl border border-white/10 dark:border-gray-800 text-primary-400">
                                    <MapPin className="w-5 h-5" />
                                </div>
                                <span className="pt-1">Av. Larco 123, Trujillo - Perú</span>
                            </li>
                            <li className="flex items-center gap-4 text-primary-100/60 dark:text-gray-400 text-base">
                                <div className="p-2.5 bg-white/5 dark:bg-gray-800 rounded-xl border border-white/10 dark:border-gray-800 text-primary-400">
                                    <Phone className="w-5 h-5" />
                                </div>
                                <span>+51 987 654 321</span>
                            </li>
                            <li className="flex items-center gap-4 text-primary-100/60 dark:text-gray-400 text-base">
                                <div className="p-2.5 bg-white/5 dark:bg-gray-800 rounded-xl border border-white/10 dark:border-gray-800 text-primary-400">
                                    <Mail className="w-5 h-5" />
                                </div>
                                <span>contacto@sedimcorp.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/10 dark:border-gray-800 mt-20 pt-10 flex flex-col md:flex-row justify-between items-center gap-6 text-primary-100/40 dark:text-gray-600 text-sm font-medium">
                    <p>&copy; {new Date().getFullYear()} SEDIMCORP. Todos los derechos reservados.</p>
                    <div className="flex gap-8">
                        <Link href="/terms" className="hover:text-primary-400 transition-colors">Términos</Link>
                        <Link href="/privacy" className="hover:text-primary-400 transition-colors">Privacidad</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

Footer.displayName = 'Footer';
