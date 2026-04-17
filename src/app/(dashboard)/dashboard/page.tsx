'use client';

import React from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useCourses } from '@/hooks/useCourses';
import { useCertificates } from '@/hooks/useCertificates';
import { StatsCard } from '@/components/dashboard/StatsCard';
import { RecentActivity } from '@/components/dashboard/RecentActivity';
import { UpcomingCourses } from '@/components/dashboard/UpcomingCourses';
import { CertificateStats } from '@/components/dashboard/CertificateStats';
import { Award, BookOpen, Download, TrendingUp, Calendar, Clock } from 'lucide-react';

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
            icon: <Award className="w-6 h-6" />,
            variant: 'primary' as const,
        },
        {
            title: 'Cursos en Progreso',
            value: inProgressCourses,
            icon: <BookOpen className="w-6 h-6" />,
            variant: 'default' as const,
        },
        {
            title: 'Certificados Obtenidos',
            value: totalCertificates,
            icon: <Download className="w-6 h-6" />,
            variant: 'success' as const,
        },
        {
            title: 'Certificados Descargados',
            value: downloadedCertificates,
            icon: <TrendingUp className="w-6 h-6" />,
            variant: 'warning' as const,
        },
    ];

    return (
        <div className="space-y-6">
            {/* Bienvenida */}
            <div className="bg-gradient-primary rounded-xl p-6 text-white">
                <h1 className="text-2xl font-bold mb-2">
                    ¡Bienvenido, {user?.first_name}! 👋
                </h1>
                <p className="text-white/80">
                    Aquí puedes ver tu progreso, acceder a tus certificados y gestionar tus cursos.
                </p>
            </div>

            {/* Tarjetas de estadísticas */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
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
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Cursos próximos */}
                <UpcomingCourses
                    enrollments={enrollments}
                    isLoading={coursesLoading}
                    maxItems={3}
                />

                {/* Estadísticas de certificados */}
                <CertificateStats
                    certificates={certificates}
                    isLoading={certsLoading}
                />
            </div>

            {/* Actividad reciente */}
            <RecentActivity
                activities={recentActivities}
                isLoading={false}
                maxItems={5}
            />

            {/* Mensaje de motivación */}
            <div className="bg-primary-50 rounded-xl p-6 text-center">
                <h3 className="text-lg font-semibold text-primary-800 mb-2">
                    ¡Sigue avanzando en tu carrera profesional!
                </h3>
                <p className="text-primary-600">
                    Cada curso completado es un paso más hacia tus objetivos. Explora nuevos cursos y sigue certificándote.
                </p>
            </div>
        </div>
    );
}
