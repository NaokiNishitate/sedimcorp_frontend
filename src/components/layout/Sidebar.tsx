'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/utils/helpers';
import { LayoutDashboard, BookOpen, Award, CreditCard, User, Settings, LogOut, X } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

const sidebarItems = [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/dashboard/courses', label: 'Mis Cursos', icon: BookOpen },
    { href: '/dashboard/certificates', label: 'Mis Certificados', icon: Award },
    { href: '/dashboard/payments', label: 'Mis Pagos', icon: CreditCard },
    { href: '/dashboard/profile', label: 'Mi Perfil', icon: User },
    { href: '/dashboard/settings', label: 'Configuración', icon: Settings },
];

interface SidebarProps {
    className?: string;
    onClose?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ className, onClose }) => {
    const pathname = usePathname();
    const { logout } = useAuth();

    return (
        <aside className={cn('w-64 bg-white border-r border-gray-200 flex flex-col h-full', className)}>
            {/* Logo del sidebar */}
            <div className="p-4 border-b border-gray-200 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                        <span className="text-white font-bold text-sm">S</span>
                    </div>
                    <span className="font-bold text-gray-900">SEDIMCORP</span>
                </div>
                {onClose && (
                    <button 
                        onClick={onClose}
                        className="lg:hidden p-1 rounded-md hover:bg-gray-100 text-gray-500"
                    >
                        <X className="w-5 h-5" />
                    </button>
                )}
            </div>

            {/* Navegación */}
            <nav className="flex-1 py-4">
                <ul className="space-y-1">
                    {sidebarItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = pathname === item.href || pathname?.startsWith(`${item.href}/`);

                        return (
                            <li key={item.href}>
                                <Link
                                    href={item.href}
                                    className={cn(
                                        'flex items-center gap-3 px-4 py-2 mx-2 rounded-lg transition-colors',
                                        isActive
                                            ? 'bg-primary-50 text-primary-600'
                                            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                    )}
                                >
                                    <Icon className="w-5 h-5" />
                                    <span className="text-sm font-medium">{item.label}</span>
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </nav>

            {/* Botón de cerrar sesión */}
            <div className="p-4 border-t border-gray-200">
                <button
                    onClick={() => logout()}
                    className="flex items-center gap-3 w-full px-4 py-2 rounded-lg text-gray-600 hover:bg-red-50 hover:text-red-600 transition-colors"
                >
                    <LogOut className="w-5 h-5" />
                    <span className="text-sm font-medium">Cerrar Sesión</span>
                </button>
            </div>
        </aside>
    );
};

Sidebar.displayName = 'Sidebar';
