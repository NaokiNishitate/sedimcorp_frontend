'use client';

import React from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useCourses } from '@/hooks/useCourses';
import { useCertificates } from '@/hooks/useCertificates';
import { StatsCard } from '@/components/dashboard/StatsCard';
import { RecentActivity } from '@/components/dashboard/RecentActivity';
import { UpcomingCourses } from '@/components/dashboard/UpcomingCourses';
import { CertificateStats } from '@/components/dashboard/CertificateStats';
import { Award, BookOpen, Download, TrendingUp, ArrowRight, Sparkles } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
    const { user } = useAuth();
    const { enrollments, isLoading: coursesLoading } = useCourses({ autoFetch: true });
    const { certificates, isLoading: certsLoading } = useCertificates({ autoFetch: true });

    // Calcular estadísticas
    const completedCourses = enrollments.filter(e => e.status === 'COMPLETED').length;
    const inProgressCourses = enrollments.filter(e => e.status === 'IN_PROGRESS').length;
    const totalCertificates = certificates.length;
    const downloadedCertificates = certificates.filter(c => c.downloaded_count > 0).length;

    // Actividades recientes simuladas (en producción vendrían de la API)
    const recentActivities = [
        {
            id: '1',
            activity_type: 'CERTIFICATE_DOWNLOAD',
            activity_type_display: 'Descarga de certificado',
            description: 'Descargaste el certificado del curso "Gestión de Proyectos"',
            timestamp: new Date().toISOString(),
            ip_address: '127.0.0.1',
            metadata: {},
        },
        {
            id: '2',
            activity_type: 'COURSE_COMPLETED',
            activity_type_display: 'Curso completado',
            description: 'Completaste el curso "Excel Avanzado para Ingenieros"',
            timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
            ip_address: '127.0.0.1',
            metadata: {},
        },
        {
            id: '3',
            activity_type: 'PAYMENT',
            activity_type_display: 'Pago realizado',
            description: 'Realizaste el pago para el curso "Gestión de Riesgos"',
            timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
            ip_address: '127.0.0.1',
            metadata: {},
        },
    ];

    const statsCards = [
        {
            title: 'Cursos Completados',
            value: completedCourses,
            icon: <Award />,
            variant: 'primary' as const,
        },
        {
            title: 'Cursos en Progreso',
            value: inProgressCourses,
            icon: <BookOpen />,
            variant: 'default' as const,
        },
        {
            title: 'Certificados',
            value: totalCertificates,
            icon: <Download />,
            variant: 'default' as const,
        },
        {
            title: 'Descargas',
            value: downloadedCertificates,
            icon: <TrendingUp />,
            variant: 'default' as const,
        },
    ];

    return (
        <div className="space-y-10 pb-20">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-1">
                    <div className="flex items-center gap-2 mb-2">
                        <div className="w-8 h-1 bg-primary-500 rounded-full"></div>
                        <span className="text-[10px] font-black text-primary-600 dark:text-primary-400 uppercase tracking-[0.3em]">Centro de Control</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black text-navy-700 dark:text-white tracking-tighter uppercase leading-none">
                        ¡Hola, {user?.first_name}! 👋
                    </h1>
                    <p className="text-gray-500 dark:text-navy-500 font-bold max-w-xl">
                        Bienvenido a tu espacio personal de aprendizaje. Aquí puedes dar seguimiento a tu progreso y gestionar tus logros.
                    </p>
                </div>
                
                <div className="flex items-center gap-4 bg-white dark:bg-navy-900 p-3 rounded-[32px] shadow-sm border border-gray-50 dark:border-navy-800 pr-6 transition-colors">
                    <div className="w-12 h-12 bg-green-50 dark:bg-green-900/20 rounded-2xl flex items-center justify-center">
                        <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.5)]"></div>
                    </div>
                    <div>
                        <p className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest">Estado</p>
                        <p className="text-sm font-black text-navy-700 dark:text-white">Cuenta Activa</p>
                    </div>
                </div>
            </div>

            {/* Tarjetas de estadísticas */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {statsCards.map((stat, index) => (
                    <StatsCard
                        key={index}
                        title={stat.title}
                        value={stat.value}
                        icon={stat.icon}
                        variant={stat.variant}
                    />
                ))}
            </div>

            {/* Grid principal */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <UpcomingCourses
                    enrollments={enrollments}
                    isLoading={coursesLoading}
                    maxItems={3}
                />

                <CertificateStats
                    certificates={certificates}
                    isLoading={certsLoading}
                />
            </div>

            {/* Actividad reciente */}
            <div className="relative">
                <div className="absolute inset-0 bg-blue-50/30 blur-3xl -z-10 rounded-full"></div>
                <RecentActivity
                    activities={recentActivities}
                    isLoading={false}
                    maxItems={5}
                />
            </div>

            {/* Banner de motivación */}
            <div className="relative overflow-hidden rounded-[40px] bg-navy-900 p-8 md:p-12 text-white shadow-2xl">
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
                
                <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="flex-1 text-center md:text-left">
                        <h2 className="text-3xl font-black tracking-tighter mb-4">
                            ¡Sigue potenciando tu perfil profesional!
                        </h2>
                        <p className="text-blue-200 font-medium text-lg max-w-xl">
                            Cada curso completado es un paso más hacia tus objetivos. Explora nuevas áreas y sigue certificándote con nosotros.
                        </p>
                    </div>
                    <Link href="/courses">
                        <button className="flex items-center gap-3 px-8 py-5 bg-white text-navy-900 rounded-[24px] font-black uppercase tracking-widest text-xs hover:bg-blue-50 transition-all shadow-xl active:scale-95 group whitespace-nowrap">
                            Ver catálogo de cursos
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
