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
            <div className="fixed right-0 top-0 bottom-0 w-80 bg-white shadow-xl z-50 animate-slide-in-right overflow-y-auto">
                {/* Header */}
                <div className="flex justify-between items-center p-4 border-b border-gray-200">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-sm">S</span>
                        </div>
                        <span className="font-bold text-gray-900">SEDIMCORP</span>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 rounded-lg hover:bg-gray-100"
                    >
                        <X className="w-5 h-5 text-gray-600" />
                    </button>
                </div>

                {/* User info (if authenticated) */}
                {isAuthenticated && user && (
                    <div className="p-4 border-b border-gray-200">
                        <div className="flex items-center gap-3">
                            <Avatar src={user.profile_image} name={user.full_name} size="md" />
                            <div>
                                <p className="font-medium text-gray-900">{user.full_name}</p>
                                <p className="text-sm text-gray-500">{user.email}</p>
                            </div>
                        </div>
                    </div>
                )}

                {/* Navigation links */}
                <nav className="py-4">
                    {!isAuthenticated ? (
                        <div className="px-4 space-y-2">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={onClose}
                                    className={cn(
                                        'block py-2 text-gray-600 hover:text-primary-600 transition-colors',
                                        pathname === link.href && 'text-primary-600 font-semibold'
                                    )}
                                >
                                    {link.label}
                                </Link>
                            ))}
                            <div className="pt-4 space-y-2">
                                <Link href="/login" onClick={onClose}>
                                    <Button variant="outline" fullWidth>
                                        Iniciar Sesión
                                    </Button>
                                </Link>
                                <Link href="/register" onClick={onClose}>
                                    <Button variant="primary" fullWidth>
                                        Registrarse
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    ) : (
                        <div className="space-y-1">
                            {userMenuItems.map((item) => {
                                const Icon = item.icon;
                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        onClick={onClose}
                                        className={cn(
                                            'flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 hover:text-primary-600 transition-colors',
                                            pathname === item.href && 'bg-primary-50 text-primary-600'
                                        )}
                                    >
                                        <Icon className="w-5 h-5" />
                                        <span>{item.label}</span>
                                    </Link>
                                );
                            })}
                            <button
                                onClick={() => {
                                    onLogout();
                                    onClose();
                                }}
                                className="flex items-center gap-3 w-full px-4 py-3 text-red-600 hover:bg-red-50 transition-colors"
                            >
                                <LogOut className="w-5 h-5" />
                                <span>Cerrar Sesión</span>
                            </button>
                        </div>
                    )}
                </nav>
            </div>
        </>
    );
};

MobileMenu.displayName = 'MobileMenu';
