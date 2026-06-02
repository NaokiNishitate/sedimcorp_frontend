'use client';

import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Select } from '@/components/ui/Select';
import { RevenueChart } from '@/components/dashboard/RevenueChart';
import { Download, FileText, TrendingUp, Users, Award, DollarSign } from 'lucide-react';
import { formatCurrency } from '@/utils/formatters';

// Datos de ejemplo
const revenueData = [
    { month: 'Ene', amount: 12500 },
    { month: 'Feb', amount: 15800 },
    { month: 'Mar', amount: 14200 },
    { month: 'Abr', amount: 18900 },
    { month: 'May', amount: 21000 },
    { month: 'Jun', amount: 23500 },
    { month: 'Jul', amount: 22800 },
    { month: 'Ago', amount: 25600 },
    { month: 'Sep', amount: 24300 },
    { month: 'Oct', amount: 27800 },
    { month: 'Nov', amount: 29100 },
    { month: 'Dic', amount: 32400 },
];

const paymentsByMethod = [
    { method: 'Yape', amount: 125000 },
    { method: 'Plin', amount: 98000 },
    { method: 'Tarjeta', amount: 87000 },
    { method: 'Transferencia', amount: 45000 },
];

const summaryCards = [
    { title: 'Ingresos Totales', value: 'S/ 289,500', icon: DollarSign, color: 'text-green-500', bg: 'bg-green-500/10', border: 'border-green-500/20' },
    { title: 'Certificados Emitidos', value: '3,456', icon: Award, color: 'text-primary-500', bg: 'bg-primary-500/10', border: 'border-primary-500/20' },
    { title: 'Usuarios Registrados', value: '1,234', icon: Users, color: 'text-accent-500', bg: 'bg-accent-500/10', border: 'border-accent-500/20' },
    { title: 'Cursos Completados', value: '2,890', icon: TrendingUp, color: 'text-primary-400', bg: 'bg-primary-400/10', border: 'border-primary-400/20' },
];

export default function AdminReportsPage() {
    const [reportType, setReportType] = useState('monthly');
    const [year, setYear] = useState('2024');

    const handleExport = () => {
        // Lógica de exportación
        alert('Exportando reporte...');
    };

    return (
        <div className="space-y-10 pb-20">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                <div className="space-y-1">
                    <div className="flex items-center gap-2 mb-2">
                        <div className="w-8 h-1 bg-primary-500 rounded-full"></div>
                        <span className="text-[10px] font-black text-primary-600 dark:text-primary-400 uppercase tracking-[0.3em]">Business Intelligence</span>
                    </div>
                    <h1 className="text-5xl font-black text-navy-700 dark:text-white tracking-tighter uppercase leading-none">Reportes</h1>
                    <p className="text-gray-500 dark:text-navy-500 font-bold max-w-lg">Analiza métricas clave, rendimiento institucional y proyecciones de crecimiento.</p>
                </div>
                <Button 
                    onClick={handleExport} 
                    className="bg-primary-500 hover:bg-primary-600 text-white rounded-2xl px-10 py-7 shadow-xl shadow-primary-500/20 hover:-translate-y-1 transition-all font-black uppercase text-xs tracking-widest active:scale-95"
                    leftIcon={<Download className="w-5 h-5" />}
                >
                    Exportar Datos
                </Button>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {summaryCards.map((card, index) => {
                    const Icon = card.icon;
                    return (
                        <Card key={index} className={`border-none shadow-xl hover:shadow-2xl transition-all duration-300 group overflow-hidden relative`}>
                            <div className={`absolute top-0 right-0 w-24 h-24 ${card.bg} rounded-full -mr-8 -mt-8 blur-2xl group-hover:scale-150 transition-transform duration-500`}></div>
                            <CardContent className="p-6 relative flex items-center justify-between">
                                <div className="space-y-0.5">
                                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 group-hover:text-gray-500 transition-colors">{card.title}</p>
                                    <p className="text-xl font-black text-navy-700 dark:text-white tracking-tighter">{card.value}</p>
                                </div>
                                <div className={`w-12 h-12 ${card.bg} ${card.border} border rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-inner`}>
                                    <Icon className={`w-6 h-6 ${card.color}`} />
                                </div>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
                {/* Chart Section */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Filters - More Integrated */}
                    <div className="flex flex-wrap items-end gap-4 bg-white dark:bg-navy-900 p-6 rounded-[24px] shadow-sm border border-gray-100 dark:border-navy-800">
                        <div className="w-full sm:w-auto">
                            <Select
                                label="Tipo de reporte"
                                options={[
                                    { value: 'monthly', label: 'Mensual' },
                                    { value: 'quarterly', label: 'Trimestral' },
                                    { value: 'yearly', label: 'Anual' },
                                ]}
                                value={reportType}
                                onChange={(e) => setReportType(e.target.value)}
                                className="sm:w-48"
                            />
                        </div>
                        <div className="w-full sm:w-auto">
                            <Select
                                label="Año"
                                options={[
                                    { value: '2023', label: '2023' },
                                    { value: '2024', label: '2024' },
                                ]}
                                value={year}
                                onChange={(e) => setYear(e.target.value)}
                                className="sm:w-36"
                            />
                        </div>
                        <div className="flex-1 hidden sm:block"></div>
                        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 pb-2.5">Filtros Activos</p>
                    </div>

                    <RevenueChart
                        data={revenueData}
                        paymentsByMethod={paymentsByMethod}
                        title="Rendimiento de Ingresos"
                    />
                </div>

                {/* Sidebar Stats */}
                <div className="space-y-8">
                    <Card className="rounded-[32px] border-none shadow-xl overflow-hidden bg-white dark:bg-navy-900">
                        <CardHeader className="p-8 pb-4">
                            <CardTitle className="text-xl font-black text-navy-700 dark:text-white uppercase tracking-tighter">Cursos Top Ventas</CardTitle>
                        </CardHeader>
                        <CardContent className="p-8 pt-0 space-y-6">
                            {[
                                { name: 'Gestión de Proyectos', students: 234, revenue: 70200, percentage: 100 },
                                { name: 'Excel Avanzado', students: 189, revenue: 47250, percentage: 80 },
                                { name: 'Análisis de Datos', students: 156, revenue: 54600, percentage: 65 },
                                { name: 'Liderazgo Empresarial', students: 123, revenue: 43050, percentage: 50 },
                                { name: 'Marketing Digital', students: 98, revenue: 29400, percentage: 40 },
                            ].map((course, index) => (
                                <div key={index} className="space-y-2 group cursor-default">
                                    <div className="flex items-center justify-between">
                                        <p className="font-bold text-navy-700 dark:text-white group-hover:text-primary-500 transition-colors">{course.name}</p>
                                        <p className="font-black text-primary-500">{formatCurrency(course.revenue)}</p>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <div className="flex-1 h-2 bg-gray-100 dark:bg-navy-800 rounded-full overflow-hidden">
                                            <div 
                                                className="h-full bg-gradient-to-r from-primary-500 to-primary-300 rounded-full transition-all duration-1000"
                                                style={{ width: `${course.percentage}%` }}
                                            ></div>
                                        </div>
                                        <span className="text-xs font-black text-gray-400 w-28 text-right">{course.students} INSCRITOS</span>
                                    </div>
                                </div>
                            ))}
                        </CardContent>
                    </Card>

                    {/* Quick Stats Banner */}
                    <div className="bg-gradient-to-br from-navy-700 to-navy-900 rounded-[32px] p-8 text-white relative overflow-hidden shadow-2xl group">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-primary-500/20 rounded-full -mr-10 -mt-10 blur-3xl group-hover:scale-150 transition-transform duration-700"></div>
                        <div className="relative space-y-4">
                            <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center border border-white/10">
                                <FileText className="w-6 h-6 text-primary-300" />
                            </div>
                            <h3 className="text-2xl font-black tracking-tighter">Reporte Mensual Disponible</h3>
                            <p className="text-white/60 text-sm leading-relaxed font-medium">El reporte detallado de Abril 2024 ya está listo para ser descargado y analizado.</p>
                            <Button variant="outline" className="w-full border-white/20 text-white hover:bg-white/10 rounded-xl py-6 font-bold">
                                Ver Detalles
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
