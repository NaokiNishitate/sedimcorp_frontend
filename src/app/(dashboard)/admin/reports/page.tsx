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
    { title: 'Ingresos Totales', value: 'S/ 289,500', icon: DollarSign, color: 'text-green-600', bg: 'bg-green-100' },
    { title: 'Certificados Emitidos', value: '3,456', icon: Award, color: 'text-blue-600', bg: 'bg-blue-100' },
    { title: 'Usuarios Registrados', value: '1,234', icon: Users, color: 'text-purple-600', bg: 'bg-purple-100' },
    { title: 'Cursos Completados', value: '2,890', icon: TrendingUp, color: 'text-orange-600', bg: 'bg-orange-100' },
];

export default function AdminReportsPage() {
    const [reportType, setReportType] = useState('monthly');
    const [year, setYear] = useState('2024');

    const handleExport = () => {
        // Lógica de exportación
        alert('Exportando reporte...');
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h1 className="text-2xl font-bold text-gray-900">Reportes</h1>
                <Button variant="primary" onClick={handleExport} leftIcon={<Download className="w-4 h-4" />}>
                    Exportar Reporte
                </Button>
            </div>

            {/* Tarjetas de resumen */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {summaryCards.map((card, index) => {
                    const Icon = card.icon;
                    return (
                        <Card key={index}>
                            <CardContent className="p-4 flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-500">{card.title}</p>
                                    <p className="text-2xl font-bold text-gray-900">{card.value}</p>
                                </div>
                                <div className={`w-12 h-12 ${card.bg} rounded-full flex items-center justify-center`}>
                                    <Icon className={`w-6 h-6 ${card.color}`} />
                                </div>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>

            {/* Filtros */}
            <Card>
                <CardContent className="p-4">
                    <div className="flex gap-4">
                        <Select
                            label="Tipo de reporte"
                            options={[
                                { value: 'monthly', label: 'Mensual' },
                                { value: 'quarterly', label: 'Trimestral' },
                                { value: 'yearly', label: 'Anual' },
                            ]}
                            value={reportType}
                            onChange={(e) => setReportType(e.target.value)}
                            className="w-40"
                        />
                        <Select
                            label="Año"
                            options={[
                                { value: '2023', label: '2023' },
                                { value: '2024', label: '2024' },
                            ]}
                            value={year}
                            onChange={(e) => setYear(e.target.value)}
                            className="w-32"
                        />
                    </div>
                </CardContent>
            </Card>

            {/* Gráfico de ingresos */}
            <RevenueChart
                data={revenueData}
                paymentsByMethod={paymentsByMethod}
                title="Ingresos por Período"
            />

            {/* Tabla de cursos más populares */}
            <Card>
                <CardHeader>
                    <CardTitle>Cursos más populares</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-3">
                        {[
                            { name: 'Gestión de Proyectos', students: 234, revenue: 70200 },
                            { name: 'Excel Avanzado', students: 189, revenue: 47250 },
                            { name: 'Análisis de Datos', students: 156, revenue: 54600 },
                            { name: 'Liderazgo Empresarial', students: 123, revenue: 43050 },
                            { name: 'Marketing Digital', students: 98, revenue: 29400 },
                        ].map((course, index) => (
                            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                <div>
                                    <p className="font-medium text-gray-900">{course.name}</p>
                                    <p className="text-sm text-gray-500">{course.students} estudiantes</p>
                                </div>
                                <div className="text-right">
                                    <p className="font-bold text-primary-600">{formatCurrency(course.revenue)}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
