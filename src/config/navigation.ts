/**
 * Configuración de navegación del sitio
 */

import {
    LayoutDashboard,
    BookOpen,
    Award,
    CreditCard,
    Users,
    Settings,
    BarChart3,
    FileText,
    HelpCircle,
    Home,
    User,
    LogOut,
} from 'lucide-react';

export const mainNavigation = [
    {
        name: 'Inicio',
        href: '/',
        icon: Home,
    },
    {
        name: 'Cursos',
        href: '/courses',
        icon: BookOpen,
    },
    {
        name: 'Validar Certificado',
        href: '/validate',
        icon: Award,
    },
    {
        name: 'Acerca de',
        href: '/about',
        icon: HelpCircle,
    },
    {
        name: 'Contacto',
        href: '/contact',
        icon: HelpCircle,
    },
];

export const userNavigation = [
    {
        name: 'Mi Perfil',
        href: '/dashboard/profile',
        icon: User,
    },
    {
        name: 'Mis Certificados',
        href: '/dashboard/certificates',
        icon: Award,
    },
    {
        name: 'Mis Cursos',
        href: '/dashboard/courses',
        icon: BookOpen,
    },
    {
        name: 'Mis Pagos',
        href: '/dashboard/payments',
        icon: CreditCard,
    },
    {
        name: 'Configuración',
        href: '/dashboard/settings',
        icon: Settings,
    },
    {
        name: 'Cerrar Sesión',
        href: '#',
        icon: LogOut,
        action: 'logout',
    },
];

export const adminNavigation = [
    {
        name: 'Dashboard',
        href: '/admin',
        icon: LayoutDashboard,
    },
    {
        name: 'Usuarios',
        href: '/admin/users',
        icon: Users,
    },
    {
        name: 'Cursos',
        href: '/admin/courses',
        icon: BookOpen,
    },
    {
        name: 'Certificados',
        href: '/admin/certificates',
        icon: Award,
    },
    {
        name: 'Pagos',
        href: '/admin/payments',
        icon: CreditCard,
    },
    {
        name: 'Reportes',
        href: '/admin/reports',
        icon: BarChart3,
    },
    {
        name: 'Configuración',
        href: '/admin/settings',
        icon: Settings,
    },
];

export const staffNavigation = [
    {
        name: 'Dashboard',
        href: '/dashboard',
        icon: LayoutDashboard,
    },
    {
        name: 'Cursos',
        href: '/dashboard/courses',
        icon: BookOpen,
    },
    {
        name: 'Certificados',
        href: '/dashboard/certificates',
        icon: Award,
    },
    {
        name: 'Pagos',
        href: '/dashboard/payments',
        icon: CreditCard,
    },
    {
        name: 'Mi Perfil',
        href: '/dashboard/profile',
        icon: User,
    },
];

export const getNavigationByRole = (role: string) => {
    switch (role) {
        case 'ADMIN':
            return adminNavigation;
        case 'STAFF':
            return staffNavigation;
        default:
            return userNavigation;
    }
};
