'use client';

import React from 'react';
import { StatsCard } from '@/components/dashboard/StatsCard';
import { RevenueChart } from '@/components/dashboard/RevenueChart';
import { RecentActivity } from '@/components/dashboard/RecentActivity';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Users, BookOpen, Award, CreditCard, TrendingUp, DollarSign } from 'lucide-react';

// Datos de ejemplo (en producción vendrían de la API)
const revenueData = [
    { month: 'Ene', amount: 12500 },
    { month: 'Feb', amount: 15800 },
    { month: 'Mar', amount: 14200 },
    { month: 'Abr', amount: 18900 },
    { month: 'May', amount: 21000 },
    { month: 'Jun', amount: 23500 },
];

const paymentsByMethod = [
    { method: 'Yape', amount: 45000 },
    { method: 'Plin', amount: 32000 },
    { method: 'Tarjeta', amount: 28000 },
    { method: 'Transferencia', amount: 15000 },
];

const recentActivities = [
    {
        id: '1',
        activity_type: 'PAYMENT',
        activity_type_display: 'Pago recibido',
        description: 'Pago de S/ 350.00 - Curso Gestión de Proyectos',
        timestamp: new Date().toISOString(),
        ip_address: '127.0.0.1',
        metadata: {},
    },
    {
        id: '2',
        activity_type: 'CERTIFICATE_GENERATED',
        activity_type_display: 'Certificado generado',
        description: 'Certificado para Carlos Mendoza',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        ip_address: '127.0.0.1',
        metadata: {},
    },
    {
        id: '3',
        activity_type: 'USER_REGISTERED',
        activity_type_display: 'Nuevo usuario',
        description: 'Registro de María Fernández',
        timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
        ip_address: '127.0.0.1',
        metadata: {},
    },
];

export default function AdminDashboardPage() {
    const stats = [
        { title: 'Usuarios Totales', value: '1,234', icon: <Users className="w-6 h-6" />, trend: { value: 12, isPositive: true, label: 'vs mes anterior' } },
        { title: 'Cursos Activos', value: '45', icon: <BookOpen className="w-6 h-6" />, trend: { value: 5, isPositive: true, label: 'nuevos' } },
        { title: 'Certificados Emitidos', value: '3,456', icon: <Award className="w-6 h-6" />, trend: { value: 23, isPositive: true, label: 'vs mes anterior' } },
        { title: 'Ingresos Totales', value: 'S/ 45,678', icon: <DollarSign className="w-6 h-6" />, trend: { value: 18, isPositive: true, label: 'vs mes anterior' } },
    ];

    return (
        <div className="space-y-6">
            {/* Tarjetas de estadísticas */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((stat, index) => (
                    <StatsCard
                        key={index}
                        title={stat.title}
                        value={stat.value}
                        icon={stat.icon}
                        trend={stat.trend}
                    />
                ))}
            </div>

            {/* Gráficos */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <RevenueChart
                    data={revenueData}
                    paymentsByMethod={paymentsByMethod}
                    title="Ingresos Mensuales"
                />
                <Card>
                    <CardHeader>
                        <CardTitle>Resumen Rápido</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                                <div className="flex items-center gap-2">
                                    <CreditCard className="w-5 h-5 text-primary-500" />
                                    <span>Pagos pendientes</span>
                                </div>
                                <span className="text-2xl font-bold text-yellow-600">23</span>
                            </div>
                            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                                <div className="flex items-center gap-2">
                                    <TrendingUp className="w-5 h-5 text-green-500" />
                                    <span>Tasa de conversión</span>
                                </div>
                                <span className="text-2xl font-bold text-green-600">68%</span>
                            </div>
                            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                                <div className="flex items-center gap-2">
                                    <Award className="w-5 h-5 text-blue-500" />
                                    <span>Certificados validados</span>
                                </div>
                                <span className="text-2xl font-bold text-blue-600">2,890</span>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Actividad reciente */}
            <RecentActivity activities={recentActivities} maxItems={5} />
        </div>
    );
}
