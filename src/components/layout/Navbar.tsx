'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/Button';
import { Avatar } from '@/components/ui/Avatar';
import { Dropdown } from '@/components/ui/Dropdown';
import { MobileMenu } from './MobileMenu';
import { Menu, X, User, LogOut, Settings, Award, BookOpen, CreditCard } from 'lucide-react';
import { cn } from '@/utils/helpers';

const navLinks = [
    { href: '/', label: 'Inicio' },
    { href: '/courses', label: 'Cursos' },
    { href: '/validate', label: 'Validar Certificado' },
    { href: '/about', label: 'Acerca de' },
    { href: '/contact', label: 'Contacto' },
];

const userMenuItems = [
    { label: 'Mi Perfil', value: '/dashboard/profile', icon: <User className="w-4 h-4" /> },
    { label: 'Mis Cursos', value: '/dashboard/courses', icon: <BookOpen className="w-4 h-4" /> },
    { label: 'Mis Certificados', value: '/dashboard/certificates', icon: <Award className="w-4 h-4" /> },
    { label: 'Mis Pagos', value: '/dashboard/payments', icon: <CreditCard className="w-4 h-4" /> },
    { label: 'Configuración', value: '/dashboard/settings', icon: <Settings className="w-4 h-4" /> },
    { label: 'Cerrar Sesión', value: 'logout', icon: <LogOut className="w-4 h-4" />, danger: true },
];

export const Navbar: React.FC = () => {
    const pathname = usePathname();
    const { user, isAuthenticated, logout } = useAuth();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleUserMenuSelect = (value: string | number) => {
        if (value === 'logout') {
            logout();
        } else if (typeof value === 'string') {
            window.location.href = value;
        }
    };

    const userTrigger = (
        <div className="flex items-center gap-2 cursor-pointer">
            <Avatar src={user?.profile_image} name={user?.full_name} size="sm" />
            <span className="hidden md:inline text-sm font-medium text-gray-700">
                {user?.first_name}
            </span>
        </div>
    );

    return (
        <>
            <nav
                className={cn(
                    'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
                    scrolled ? 'bg-white shadow-md py-2' : 'bg-white/95 backdrop-blur-sm py-4'
                )}
            >
                <div className="container-custom">
                    <div className="flex items-center justify-between">
                        {/* Logo */}
                        <Link href="/" className="flex items-center gap-2">
                            <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                                <span className="text-white font-bold text-xl">S</span>
                            </div>
                            <span className="font-bold text-xl text-gray-900 hidden sm:inline">
                                SEDIMCORP
                            </span>
                        </Link>

                        {/* Desktop Navigation */}
                        <div className="hidden md:flex items-center gap-6">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={cn(
                                        'text-gray-600 hover:text-primary-600 transition-colors',
                                        pathname === link.href && 'text-primary-600 font-semibold'
                                    )}
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </div>

                        {/* Desktop Actions */}
                        <div className="hidden md:flex items-center gap-4">
                            {isAuthenticated ? (
                                <Dropdown
                                    trigger={userTrigger}
                                    items={userMenuItems}
                                    onSelect={handleUserMenuSelect}
                                    placement="bottom-right"
                                />
                            ) : (
                                <>
                                    <Link href="/login">
                                        <Button variant="ghost" size="sm">
                                            Iniciar Sesión
                                        </Button>
                                    </Link>
                                    <Link href="/register">
                                        <Button variant="primary" size="sm">
                                            Registrarse
                                        </Button>
                                    </Link>
                                </>
                            )}
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setIsMobileMenuOpen(true)}
                            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
                        >
                            <Menu className="w-6 h-6 text-gray-600" />
                        </button>
                    </div>
                </div>
            </nav>

            {/* Mobile Menu */}
            <MobileMenu
                isOpen={isMobileMenuOpen}
                onClose={() => setIsMobileMenuOpen(false)}
                navLinks={navLinks}
                isAuthenticated={isAuthenticated}
                user={user}
                onLogout={logout}
            />

            {/* Spacer para evitar que el contenido quede detrás del navbar */}
            <div className="h-16 md:h-20" />
        </>
    );
};

Navbar.displayName = 'Navbar';
