'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/Button';
import { Avatar } from '@/components/ui/Avatar';
import { Dropdown } from '@/components/ui/Dropdown';
import { MobileMenu } from './MobileMenu';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { Menu, X, User, LogOut, Settings, Award, BookOpen, CreditCard } from 'lucide-react';
import { cn } from '@/utils/helpers';
import { useTheme } from '@/context/ThemeContext';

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
    const router = useRouter();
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
            router.push(value);
        }
    };

    const userTrigger = (
        <div className="flex items-center gap-2 cursor-pointer">
            <Avatar src={user?.profile_image} name={user?.full_name} size="sm" />
            <span className="hidden md:inline text-sm font-medium text-gray-700 dark:text-gray-300">
                {user?.first_name}
            </span>
        </div>
    );

    return (
        <>
            <nav
                className={cn(
                    'fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b',
                    scrolled 
                        ? 'bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-lg py-2 border-gray-100 dark:border-gray-800' 
                        : 'bg-white/80 dark:bg-gray-900/80 backdrop-blur-md py-4 border-transparent'
                )}
            >
                <div className="container-custom">
                    <div className="flex items-center justify-between h-16 md:h-20">
                        {/* Logo */}
                        <Link href="/" className="flex items-center gap-3 group">
                            <div className="relative">
                                <img
                                    src="/images/logo.png"
                                    alt="SEDIMCORP Logo"
                                    className="h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-110"
                                />
                            </div>
                            <span className={cn(
                                "font-black text-2xl tracking-tighter transition-colors hidden sm:inline text-navy-700 dark:text-white"
                            )}>
                                SEDIMCORP
                            </span>
                        </Link>

                        {/* Desktop Navigation */}
                        <div className="hidden md:flex items-center gap-8">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={cn(
                                        'transition-all duration-200 text-sm uppercase tracking-widest font-bold relative py-2 px-1 group',
                                        pathname === link.href 
                                            ? 'text-primary-500 dark:text-primary-400' 
                                            : 'text-navy-700 dark:text-gray-300 hover:text-primary-500 dark:hover:text-primary-400'
                                    )}
                                >
                                    {link.label}
                                    <span className={cn(
                                        "absolute bottom-0 left-0 w-full h-0.5 bg-primary-500 dark:bg-primary-400 transition-transform duration-300 origin-left",
                                        pathname === link.href ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                                    )}></span>
                                </Link>
                            ))}
                        </div>

                        {/* Desktop Actions */}
                        <div className="hidden md:flex items-center gap-4">
                            <ThemeToggle />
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
                                        <Button 
                                            variant="ghost" 
                                            className="transition-colors font-bold text-navy-700 dark:text-gray-300 hover:bg-primary-50 dark:hover:bg-gray-800"
                                        >
                                            Iniciar Sesión
                                        </Button>
                                    </Link>
                                    <Link href="/register">
                                        <Button 
                                            variant="primary"
                                            className="bg-primary-500 hover:bg-primary-600 text-white shadow-lg font-bold px-8 rounded-full transition-all duration-300 hover:scale-105"
                                        >
                                            Registrarse
                                        </Button>
                                    </Link>
                                </>
                            )}
                        </div>

                        {/* Mobile Menu Button */}
                        <div className="flex items-center gap-3 md:hidden">
                            <ThemeToggle />
                            <button
                                onClick={() => setIsMobileMenuOpen(true)}
                                className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors border border-gray-100 dark:border-gray-800"
                            >
                                <Menu className="w-6 h-6 text-navy-700 dark:text-white" />
                            </button>
                        </div>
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
        </>
    );
};

Navbar.displayName = 'Navbar';
