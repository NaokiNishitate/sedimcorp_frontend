'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/utils/helpers';
import {
    LayoutDashboard,
    Users,
    BookOpen,
    Award,
    CreditCard,
    FileText,
    BarChart3,
    Settings,
    LogOut,
    Shield,
    X,
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

const adminItems = [
    { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/admin/users', label: 'Usuarios', icon: Users },
    { href: '/admin/courses', label: 'Cursos', icon: BookOpen },
    { href: '/admin/certificates', label: 'Certificados', icon: Award },
    { href: '/admin/certificates/templates', label: 'Plantillas', icon: FileText },
    { href: '/admin/payments', label: 'Pagos', icon: CreditCard },
    { href: '/admin/reports', label: 'Reportes', icon: BarChart3 },
    { href: '/admin/settings', label: 'Configuración', icon: Settings },
];

interface AdminSidebarProps {
    className?: string;
    onClose?: () => void;
}

export const AdminSidebar: React.FC<AdminSidebarProps> = ({ className, onClose }) => {
    const pathname = usePathname();
    const { user, logout } = useAuth();

    return (
        <aside className={cn('w-64 bg-gray-900 text-white flex flex-col h-full', className)}>
            {/* Logo */}
            <div className="p-4 border-b border-gray-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                        <span className="text-white font-bold text-sm">S</span>
                    </div>
                    <span className="font-bold">SEDIMCORP</span>
                    <Shield className="w-4 h-4 text-primary-400 ml-2" />
                </div>
                {onClose && (
                    <button 
                        onClick={onClose}
                        className="lg:hidden p-1 rounded-md hover:bg-gray-800 text-gray-400"
                    >
                        <X className="w-5 h-5" />
                    </button>
                )}
            </div>

            <div className="p-4 border-b border-gray-800">
                <p className="text-xs text-gray-400">Panel de Administración</p>
            </div>

            {/* Información del admin */}
            <div className="p-4 border-b border-gray-800">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center">
                        <span className="text-sm font-bold">
                            {user?.first_name?.charAt(0)}{user?.last_name?.charAt(0)}
                        </span>
                    </div>
                    <div>
                        <p className="text-sm font-medium">{user?.full_name}</p>
                        <p className="text-xs text-gray-400">{user?.user_type}</p>
                    </div>
                </div>
            </div>

            {/* Navegación */}
            <nav className="flex-1 py-4 overflow-y-auto">
                <ul className="space-y-1">
                    {adminItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = pathname === item.href || pathname?.startsWith(`${item.href}/`);

                        return (
                            <li key={item.href}>
                                <Link
                                    href={item.href}
                                    className={cn(
                                        'flex items-center gap-3 px-4 py-2 mx-2 rounded-lg transition-colors',
                                        isActive
                                            ? 'bg-primary-600 text-white'
                                            : 'text-gray-300 hover:bg-gray-800 hover:text-white'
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
            <div className="p-4 border-t border-gray-800">
                <button
                    onClick={() => logout()}
                    className="flex items-center gap-3 w-full px-4 py-2 rounded-lg text-gray-300 hover:bg-red-600 hover:text-white transition-colors"
                >
                    <LogOut className="w-5 h-5" />
                    <span className="text-sm font-medium">Cerrar Sesión</span>
                </button>
            </div>
        </aside>
    );
};

AdminSidebar.displayName = 'AdminSidebar';
