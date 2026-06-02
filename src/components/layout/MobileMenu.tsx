'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/utils/helpers';
import { Button } from '@/components/ui/Button';
import { Avatar } from '@/components/ui/Avatar';
import { X, LogOut, User, Award, BookOpen, CreditCard, Settings } from 'lucide-react';

interface MobileMenuProps {
    isOpen: boolean;
    onClose: () => void;
    navLinks: Array<{ href: string; label: string }>;
    isAuthenticated: boolean;
    user: any;
    onLogout: () => void;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({
    isOpen,
    onClose,
    navLinks,
    isAuthenticated,
    user,
    onLogout,
}) => {
    const pathname = usePathname();

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    if (!isOpen) return null;

    const userMenuItems = [
        { href: '/dashboard', label: 'Dashboard', icon: User },
        { href: '/dashboard/courses', label: 'Mis Cursos', icon: BookOpen },
        { href: '/dashboard/certificates', label: 'Mis Certificados', icon: Award },
        { href: '/dashboard/payments', label: 'Mis Pagos', icon: CreditCard },
        { href: '/dashboard/settings', label: 'Configuración', icon: Settings },
    ];

    return (
        <>
            {/* Overlay */}
            <div
                className="fixed inset-0 bg-black bg-opacity-50 z-50"
                onClick={onClose}
            />

            {/* Menu panel */}
            <div className="fixed right-0 top-0 bottom-0 w-80 bg-white dark:bg-gray-900 shadow-xl z-50 animate-slide-in-right overflow-y-auto">
                {/* Header */}
                <div className="flex justify-between items-center p-6 border-b border-gray-100 dark:border-gray-800">
                    <div className="flex items-center gap-3">
                        <img
                            src="/images/logo.png"
                            alt="SEDIMCORP"
                            className="h-10 w-auto object-contain"
                        />
                        <span className="font-black text-xl tracking-tighter text-navy-700 dark:text-white">SEDIMCORP</span>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 border border-gray-100 dark:border-gray-800"
                    >
                        <X className="w-5 h-5 text-navy-700 dark:text-white" />
                    </button>
                </div>

                {/* User info (if authenticated) */}
                {isAuthenticated && user && (
                    <div className="p-6 bg-navy-50/50 dark:bg-gray-800/50 border-b border-gray-100 dark:border-gray-800">
                        <div className="flex items-center gap-4">
                            <Avatar src={user.profile_image} name={user.full_name} size="md" />
                            <div>
                                <p className="font-bold text-navy-700 dark:text-white">{user.full_name}</p>
                                <p className="text-xs text-navy-400 dark:text-gray-400 font-medium uppercase tracking-wider">{user.email}</p>
                            </div>
                        </div>
                    </div>
                )}

                {/* Navigation links */}
                <nav className="p-6">
                    {!isAuthenticated ? (
                        <div className="space-y-4">
                            <div className="space-y-2">
                                {navLinks.map((link) => (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        onClick={onClose}
                                        className={cn(
                                            'block py-3 px-4 rounded-xl text-sm font-bold uppercase tracking-widest transition-all',
                                            pathname === link.href 
                                                ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400' 
                                                : 'text-navy-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800'
                                        )}
                                    >
                                        {link.label}
                                    </Link>
                                ))}
                            </div>
                            <div className="pt-6 space-y-3">
                                <Link href="/login" onClick={onClose} className="block">
                                    <Button variant="ghost" fullWidth className="font-bold text-navy-700 dark:text-gray-300 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800">
                                        Iniciar Sesión
                                    </Button>
                                </Link>
                                <Link href="/register" onClick={onClose} className="block">
                                    <Button variant="primary" fullWidth className="bg-blue-600 font-bold rounded-xl py-4 shadow-lg">
                                        Registrarse
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    ) : (
                        <div className="space-y-2">
                            {userMenuItems.map((item) => {
                                const Icon = item.icon;
                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        onClick={onClose}
                                        className={cn(
                                            'flex items-center gap-4 px-4 py-4 rounded-xl text-sm font-bold uppercase tracking-widest transition-all',
                                            pathname === item.href 
                                                ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400' 
                                                : 'text-navy-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800'
                                        )}
                                    >
                                        <Icon className="w-5 h-5" />
                                        <span>{item.label}</span>
                                    </Link>
                                );
                            })}
                            <div className="pt-4 mt-4 border-t border-gray-100 dark:border-gray-800">
                                <button
                                    onClick={() => {
                                        onLogout();
                                        onClose();
                                    }}
                                    className="flex items-center gap-4 w-full px-4 py-4 rounded-xl text-sm font-bold uppercase tracking-widest text-red-600 hover:bg-red-50 dark:hover:bg-red-900/10 transition-all"
                                >
                                    <LogOut className="w-5 h-5" />
                                    <span>Cerrar Sesión</span>
                                </button>
                            </div>
                        </div>
                    )}
                </nav>
            </div>
        </>
    );
};

MobileMenu.displayName = 'MobileMenu';
