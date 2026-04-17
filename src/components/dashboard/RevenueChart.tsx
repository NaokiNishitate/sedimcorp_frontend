'use client';

import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Select } from '@/components/ui/Select';
import { formatCurrency } from '@/utils/formatters';
import {
    LineChart,
    Line,
    AreaChart,
    Area,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
} from 'recharts';

interface RevenueChartProps {
    data: Array<{ month: string; amount: number }>;
    paymentsByMethod?: Array<{ method: string; amount: number }>;
    title?: string;
    type?: 'line' | 'area' | 'bar';
    height?: number;
}

const COLORS = ['#009173', '#195591', '#f58759', '#10b981', '#f59e0b', '#ef4444'];

export const RevenueChart: React.FC<RevenueChartProps> = ({
    data,
    paymentsByMethod,
    title = 'Ingresos Mensuales',
    type = 'area',
    height = 300,
}) => {
    const [chartType, setChartType] = React.useState<'line' | 'area' | 'bar'>(type);

    const formatYAxis = (value: number) => {
        if (value >= 1000) {
            return `S/ ${(value / 1000).toFixed(0)}K`;
        }
        return `S/ ${value}`;
    };

    const formatTooltip = (value: any) => {
        return [formatCurrency(Number(value)), 'Ingresos'];
    };

    const renderChart = () => {
        switch (chartType) {
            case 'line':
                return (
                    <LineChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                        <XAxis dataKey="month" stroke="#9ca3af" fontSize={12} />
                        <YAxis tickFormatter={formatYAxis} stroke="#9ca3af" fontSize={12} />
                        <Tooltip formatter={formatTooltip} />
                        <Legend />
                        <Line
                            type="monotone"
                            dataKey="amount"
                            name="Ingresos"
                            stroke="#009173"
                            strokeWidth={2}
                            dot={{ fill: '#009173', r: 4 }}
                            activeDot={{ r: 6 }}
                        />
                    </LineChart>
                );
            case 'bar':
                return (
                    <BarChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                        <XAxis dataKey="month" stroke="#9ca3af" fontSize={12} />
                        <YAxis tickFormatter={formatYAxis} stroke="#9ca3af" fontSize={12} />
                        <Tooltip formatter={formatTooltip} />
                        <Legend />
                        <Bar dataKey="amount" name="Ingresos" fill="#009173" radius={[4, 4, 0, 0]} />
                    </BarChart>
                );
            default:
                return (
                    <AreaChart data={data}>
                        <defs>
                            <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#009173" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#009173" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                        <XAxis dataKey="month" stroke="#9ca3af" fontSize={12} />
                        <YAxis tickFormatter={formatYAxis} stroke="#9ca3af" fontSize={12} />
                        <Tooltip formatter={formatTooltip} />
                        <Legend />
                        <Area
                            type="monotone"
                            dataKey="amount"
                            name="Ingresos"
                            stroke="#009173"
                            strokeWidth={2}
                            fill="url(#colorAmount)"
                        />
                    </AreaChart>
                );
        }
    };

    return (
        <Card>
            <CardHeader>
                <div className="flex justify-between items-center">
                    <CardTitle>{title}</CardTitle>
                    <div className="flex gap-2">
                        <Select
                            value={chartType}
                            onChange={(e) => setChartType(e.target.value as 'line' | 'area' | 'bar')}
                            options={[
                                { value: 'area', label: 'Área' },
                                { value: 'line', label: 'Línea' },
                                { value: 'bar', label: 'Barras' },
                            ]}
                            className="w-32"
                        />
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                {data.length === 0 ? (
                    <div className="text-center py-12 text-gray-500">
                        No hay datos disponibles
                    </div>
                ) : (
                    <div style={{ width: '100%', height: height }}>
                        <ResponsiveContainer>
                            {renderChart()}
                        </ResponsiveContainer>
                    </div>
                )}

                {/* Gráfico de métodos de pago */}
                {paymentsByMethod && paymentsByMethod.length > 0 && (
                    <div className="mt-8">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">Distribución por método de pago</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <ResponsiveContainer width="100%" height={250}>
                                <PieChart>
                                    <Pie
                                        data={paymentsByMethod}
                                        cx="50%"
                                        cy="50%"
                                        labelLine={false}
                                        label={({ name, percent }: any) => `${name}: ${((percent || 0) * 100).toFixed(0)}%`}
                                        outerRadius={80}
                                        fill="#8884d8"
                                        dataKey="amount"
                                        nameKey="method"
                                    >
                                        {paymentsByMethod.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip formatter={(value) => formatCurrency(value as number)} />
                                </PieChart>
                            </ResponsiveContainer>
                            <div className="space-y-2">
                                {paymentsByMethod.map((item, index) => (
                                    <div key={index} className="flex justify-between items-center p-2 border-b border-gray-100">
                                        <div className="flex items-center gap-2">
                                            <div
                                                className="w-3 h-3 rounded-full"
                                                style={{ backgroundColor: COLORS[index % COLORS.length] }}
                                            />
                                            <span className="text-sm text-gray-700">{item.method}</span>
                                        </div>
                                        <span className="text-sm font-medium text-gray-900">
                                            {formatCurrency(item.amount)}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </CardContent>
        </Card>
    );
};

RevenueChart.displayName = 'RevenueChart';
