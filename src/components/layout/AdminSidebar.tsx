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
import { ThemeToggle } from '../ui/ThemeToggle';
import { useTheme } from '@/context/ThemeContext';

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
    const { theme } = useTheme();

    return (
        <aside className={cn('w-72 bg-white dark:bg-navy-900 border-r border-gray-100 dark:border-navy-800 flex flex-col h-full shadow-sm transition-colors duration-300', className)}>
            {/* Logo */}
            <div className="p-8 border-b border-gray-50 dark:border-navy-800 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-3 group">
                    <img
                        src="/images/logo.png"
                        alt="SEDIMCORP"
                        className="h-10 w-auto object-contain transition-transform group-hover:scale-110"
                    />
                    <div className="flex flex-col">
                        <span className="font-black text-xl tracking-tighter text-navy-700 dark:text-white leading-none transition-colors">SEDIMCORP</span>
                        <span className="text-[10px] font-black uppercase tracking-widest text-blue-600 dark:text-blue-400 mt-1">Admin Panel</span>
                    </div>
                </Link>
                {onClose && (
                    <button 
                        onClick={onClose}
                        className="lg:hidden p-2 rounded-xl hover:bg-gray-50 dark:hover:bg-navy-800 border border-gray-100 dark:border-navy-700 text-navy-700 dark:text-gray-300 transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>
                )}
            </div>

            {/* User Info Section */}
            <div className="p-6">
                <div className="bg-navy-900 dark:bg-navy-800 rounded-[32px] p-6 shadow-xl relative overflow-hidden group transition-colors">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/20 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
                    
                    <div className="flex items-center gap-4 relative z-10">
                        <div className="w-12 h-12 bg-white dark:bg-navy-950 rounded-2xl flex items-center justify-center shadow-lg border-2 border-white/10 group-hover:scale-110 transition-all">
                            <span className="text-navy-900 dark:text-white font-black text-lg">
                                {user?.first_name?.charAt(0)}{user?.last_name?.charAt(0)}
                            </span>
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-black text-white truncate tracking-tight">{user?.full_name}</p>
                            <p className="text-[10px] font-black text-blue-300 dark:text-blue-400 uppercase tracking-widest mt-0.5">{user?.user_type}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Navegación */}
            <nav className="flex-1 px-4 py-4 overflow-y-auto space-y-8">
                <div>
                    <p className="px-4 text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-[0.2em] mb-4">Menú Principal</p>
                    <ul className="space-y-2">
                        {adminItems.map((item) => {
                            const Icon = item.icon;
                            const isActive = pathname === item.href || pathname?.startsWith(`${item.href}/`);

                            return (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        className={cn(
                                            'flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-200 group relative',
                                            isActive
                                                ? 'bg-blue-50 dark:bg-blue-600/10 text-blue-600 dark:text-blue-400'
                                                : 'text-navy-700 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-navy-800 hover:text-blue-600 dark:hover:text-blue-400'
                                        )}
                                    >
                                        <Icon className={cn(
                                            "w-5 h-5 transition-transform group-hover:scale-110",
                                            isActive ? "text-blue-600 dark:text-blue-400" : "text-navy-400 dark:text-gray-500 group-hover:text-blue-600 dark:group-hover:text-blue-400"
                                        )} />
                                        <span className={cn(
                                            "text-sm font-bold tracking-tight",
                                            isActive ? "font-black" : ""
                                        )}>{item.label}</span>
                                        
                                        {isActive && (
                                            <span className="absolute right-3 w-1.5 h-1.5 bg-blue-600 dark:bg-blue-400 rounded-full shadow-[0_0_10px_rgba(37,99,235,0.5)]"></span>
                                        )}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </div>

                {/* Theme Toggle in Navigation for visibility */}
                <div className="px-4">
                    <p className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-[0.2em] mb-4">Personalización</p>
                    <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-navy-800/50 rounded-3xl border border-transparent dark:border-navy-800 transition-colors">
                        <span className="text-sm font-bold text-navy-700 dark:text-gray-300">
                            {theme === 'dark' ? 'Modo Claro' : 'Modo Oscuro'}
                        </span>
                        <ThemeToggle className="scale-90" />
                    </div>
                </div>
            </nav>

            {/* Footer Sidebar */}
            <div className="p-4 mt-auto">
                <button
                    onClick={() => logout()}
                    className="flex items-center gap-3 w-full px-6 py-4 rounded-[24px] text-sm font-black uppercase tracking-widest text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 transition-all group"
                >
                    <LogOut className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
                    <span>Cerrar Sesión</span>
                </button>
            </div>
        </aside>
    );
};

AdminSidebar.displayName = 'AdminSidebar';
