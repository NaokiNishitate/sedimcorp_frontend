'use client';

import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Select } from '@/components/ui/Select';
import { formatCurrency } from '@/utils/formatters';
import { useTheme } from '@/context/ThemeContext';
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
    const { theme } = useTheme();
    const isDark = theme === 'dark';

    const formatYAxis = (value: number) => {
        if (value >= 1000) {
            return `S/ ${(value / 1000).toFixed(0)}K`;
        }
        return `S/ ${value}`;
    };

    const formatTooltip = (value: any) => {
        return [formatCurrency(Number(value)), 'Ingresos'];
    };

    const gridColor = isDark ? '#1e293b' : '#e5e7eb';
    const textColor = isDark ? '#94a3b8' : '#9ca3af';

    const renderChart = () => {
        switch (chartType) {
            case 'line':
                return (
                    <LineChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                        <XAxis dataKey="month" stroke={textColor} fontSize={12} />
                        <YAxis tickFormatter={formatYAxis} stroke={textColor} fontSize={12} />
                        <Tooltip 
                            formatter={formatTooltip}
                            contentStyle={{ 
                                backgroundColor: isDark ? '#0f172a' : '#fff',
                                borderColor: isDark ? '#1e293b' : '#e5e7eb',
                                borderRadius: '12px',
                                color: isDark ? '#fff' : '#000'
                            }}
                        />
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
                        <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                        <XAxis dataKey="month" stroke={textColor} fontSize={12} />
                        <YAxis tickFormatter={formatYAxis} stroke={textColor} fontSize={12} />
                        <Tooltip 
                            formatter={formatTooltip}
                            contentStyle={{ 
                                backgroundColor: isDark ? '#0f172a' : '#fff',
                                borderColor: isDark ? '#1e293b' : '#e5e7eb',
                                borderRadius: '12px',
                                color: isDark ? '#fff' : '#000'
                            }}
                        />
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
                        <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                        <XAxis dataKey="month" stroke={textColor} fontSize={12} />
                        <YAxis tickFormatter={formatYAxis} stroke={textColor} fontSize={12} />
                        <Tooltip 
                            formatter={formatTooltip}
                            contentStyle={{ 
                                backgroundColor: isDark ? '#0f172a' : '#fff',
                                borderColor: isDark ? '#1e293b' : '#e5e7eb',
                                borderRadius: '12px',
                                color: isDark ? '#fff' : '#000'
                            }}
                        />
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
        <Card className="rounded-[40px] shadow-2xl border-gray-50 dark:border-navy-800 overflow-hidden bg-white dark:bg-navy-900 transition-colors duration-300">
            <CardHeader className="p-8 pb-4">
                <div className="flex justify-between items-center">
                    <CardTitle className="text-2xl font-black text-navy-700 dark:text-white tracking-tighter transition-colors">{title}</CardTitle>
                    <div className="flex gap-2">
                        <Select
                            value={chartType}
                            onChange={(e) => setChartType(e.target.value as 'line' | 'area' | 'bar')}
                            options={[
                                { value: 'area', label: 'Área' },
                                { value: 'line', label: 'Línea' },
                                { value: 'bar', label: 'Barras' },
                            ]}
                            className="w-32 rounded-xl border-gray-100 dark:border-navy-700 font-bold text-xs uppercase tracking-widest bg-gray-50 dark:bg-navy-800 transition-colors"
                        />
                    </div>
                </div>
            </CardHeader>
            <CardContent className="p-8 pt-4">
                {data.length === 0 ? (
                    <div className="text-center py-12 text-gray-400 dark:text-gray-500 font-medium">
                        No hay datos disponibles para graficar
                    </div>
                ) : (
                    <div style={{ width: '100%', height: height }} className="mt-4">
                        <ResponsiveContainer>
                            {renderChart()}
                        </ResponsiveContainer>
                    </div>
                )}

                {/* Gráfico de métodos de pago */}
                {paymentsByMethod && paymentsByMethod.length > 0 && (
                    <div className="mt-12 pt-8 border-t border-gray-50 dark:border-navy-800">
                        <h3 className="text-lg font-black text-navy-700 dark:text-white mb-8 tracking-tighter uppercase transition-colors">Distribución de Pagos</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
                            <ResponsiveContainer width="100%" height={250}>
                                <PieChart>
                                    <Pie
                                        data={paymentsByMethod}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={90}
                                        paddingAngle={5}
                                        dataKey="amount"
                                        nameKey="method"
                                        stroke="none"
                                    >
                                        {paymentsByMethod.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip 
                                        contentStyle={{ 
                                            backgroundColor: isDark ? '#0f172a' : '#fff',
                                            borderRadius: '16px', 
                                            border: 'none', 
                                            boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                                            color: isDark ? '#fff' : '#000'
                                        }}
                                        formatter={(value) => formatCurrency(value as number)} 
                                    />
                                </PieChart>
                            </ResponsiveContainer>
                            <div className="space-y-3">
                                {paymentsByMethod.map((item, index) => (
                                    <div key={index} className="flex justify-between items-center p-4 rounded-2xl bg-gray-50/50 dark:bg-navy-800/50 hover:bg-white dark:hover:bg-navy-800 transition-all border border-transparent hover:border-gray-100 dark:hover:border-navy-700 hover:shadow-sm group">
                                        <div className="flex items-center gap-3">
                                            <div
                                                className="w-4 h-4 rounded-lg shadow-sm"
                                                style={{ backgroundColor: COLORS[index % COLORS.length] }}
                                            />
                                            <span className="text-sm font-bold text-gray-500 dark:text-gray-400 group-hover:text-navy-700 dark:group-hover:text-white transition-colors">{item.method}</span>
                                        </div>
                                        <span className="text-sm font-black text-navy-700 dark:text-white transition-colors">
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
