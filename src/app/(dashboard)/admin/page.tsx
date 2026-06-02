'use client';

import React from 'react';
import { StatsCard } from '@/components/dashboard/StatsCard';
import { RevenueChart } from '@/components/dashboard/RevenueChart';
import { RecentActivity } from '@/components/dashboard/RecentActivity';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Users, BookOpen, Award, CreditCard, TrendingUp, DollarSign } from 'lucide-react';
import { cn } from '@/utils/helpers';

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
    const [mounted, setMounted] = React.useState(false);

    React.useEffect(() => {
        setMounted(true);
    }, []);

    const stats = [
        { title: 'Usuarios Totales', value: '1,234', icon: <Users />, trend: { value: 12, isPositive: true, label: 'este mes' }, variant: 'primary' },
        { title: 'Cursos Activos', value: '45', icon: <BookOpen />, trend: { value: 5, isPositive: true, label: 'nuevos' }, variant: 'default' },
        { title: 'Certificados', value: '3,456', icon: <Award />, trend: { value: 23, isPositive: true, label: 'emitidos' }, variant: 'default' },
        { title: 'Ingresos Totales', value: 'S/ 45.6K', icon: <DollarSign />, trend: { value: 18, isPositive: true, label: 'crecimiento' }, variant: 'default' },
    ];

    if (!mounted) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    return (
        <div className="space-y-10 pb-20">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-1">
                    <div className="flex items-center gap-2 mb-2">
                        <div className="w-8 h-1 bg-primary-500 rounded-full"></div>
                        <span className="text-[10px] font-black text-primary-600 dark:text-primary-400 uppercase tracking-[0.3em]">Administración Central</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black text-navy-700 dark:text-white tracking-tighter uppercase leading-none">
                        Panel de Control
                    </h1>
                    <p className="text-gray-500 dark:text-navy-500 font-bold max-w-xl">
                        Bienvenido de nuevo. Aquí tienes un resumen del estado actual de la plataforma y actividades recientes.
                    </p>
                </div>
                <div className="flex items-center gap-3 bg-white dark:bg-navy-900 p-2 rounded-2xl shadow-sm border border-gray-50 dark:border-navy-800 transition-colors">
                    <div className="px-4 py-2 bg-blue-50 dark:bg-blue-900/30 rounded-xl transition-colors">
                        <span className="text-xs font-black text-blue-600 dark:text-blue-400 uppercase tracking-widest">Estado del Sistema</span>
                    </div>
                    <div className="flex items-center gap-2 pr-4">
                        <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.5)]"></div>
                        <span className="text-sm font-bold text-navy-700 dark:text-gray-200 transition-colors">Operativo</span>
                    </div>
                </div>
            </div>

            {/* Tarjetas de estadísticas */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                    <StatsCard
                        key={index}
                        title={stat.title}
                        value={stat.value}
                        icon={stat.icon}
                        trend={stat.trend}
                        variant={stat.variant as any}
                    />
                ))}
            </div>

            {/* Gráficos y Resumen */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                    <RevenueChart
                        data={revenueData}
                        paymentsByMethod={paymentsByMethod}
                        title="Rendimiento de Ingresos"
                    />
                </div>
                
                <Card className="rounded-[40px] shadow-2xl border-gray-50 dark:border-navy-800 overflow-hidden bg-white dark:bg-navy-900 transition-colors duration-300">
                    <CardHeader className="p-8 pb-4">
                        <CardTitle className="text-2xl font-black text-navy-700 dark:text-white tracking-tighter flex items-center gap-3 transition-colors">
                            <div className="w-10 h-10 bg-blue-50 dark:bg-blue-900/30 rounded-xl flex items-center justify-center transition-colors">
                                <TrendingUp className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                            </div>
                            Resumen Rápido
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="p-8 pt-4">
                        <div className="space-y-6">
                            {[
                                { label: 'Pagos pendientes', value: '23', icon: CreditCard, color: 'text-yellow-600 dark:text-yellow-400', bg: 'bg-yellow-50 dark:bg-yellow-900/30' },
                                { label: 'Tasa de conversión', value: '68%', icon: TrendingUp, color: 'text-green-600 dark:text-green-400', bg: 'bg-green-50 dark:bg-green-900/30' },
                                { label: 'Certificados validados', value: '2.8K', icon: Award, color: 'text-blue-600 dark:text-blue-400', bg: 'bg-blue-50 dark:bg-blue-900/30' },
                            ].map((item, i) => (
                                <div key={i} className="flex justify-between items-center p-5 rounded-[24px] bg-gray-50/50 dark:bg-navy-800/50 hover:bg-white dark:hover:bg-navy-800 transition-all hover:shadow-lg border border-transparent hover:border-gray-100 dark:hover:border-navy-700 group">
                                    <div className="flex items-center gap-4">
                                        <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110", item.bg)}>
                                            <item.icon className={cn("w-6 h-6", item.color)} />
                                        </div>
                                        <span className="font-bold text-gray-500 dark:text-gray-400 tracking-tight transition-colors">{item.label}</span>
                                    </div>
                                    <span className={cn("text-2xl font-black tracking-tighter transition-colors", item.color)}>{item.value}</span>
                                </div>
                            ))}
                        </div>

                        <button className="w-full mt-10 py-5 bg-navy-900 dark:bg-blue-600 text-white rounded-[24px] font-black uppercase tracking-widest text-xs hover:bg-blue-600 dark:hover:bg-blue-500 transition-all shadow-xl shadow-navy-900/10 active:scale-[0.98]">
                            Generar Reporte Detallado
                        </button>
                    </CardContent>
                </Card>
            </div>

            {/* Actividad reciente */}
            <div className="relative">
                <div className="absolute inset-0 bg-blue-50/30 blur-3xl -z-10 rounded-full"></div>
                <RecentActivity activities={recentActivities} maxItems={5} />
            </div>
        </div>
    );
}
