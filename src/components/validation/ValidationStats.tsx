'use client';

import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { TrendingUp, TrendingDown, CheckCircle, XCircle, Eye, Calendar } from 'lucide-react';

interface ValidationStatsProps {
    stats: {
        total_attempts: number;
        successful_attempts: number;
        failed_attempts: number;
        success_rate: number;
        last_24h: number;
        last_7d: number;
        last_30d: number;
        top_certificates: Array<{
            certificate__certificate_code: string;
            certificate__participant_name: string;
            certificate__course_name: string;
            count: number;
        }>;
    };
    isLoading?: boolean;
}

export const ValidationStats: React.FC<ValidationStatsProps> = ({
    stats,
    isLoading = false,
}) => {
    if (isLoading) {
        return (
            <Card>
                <CardHeader>
                    <CardTitle>Estadísticas de Validación</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="h-20 bg-gray-100 rounded animate-pulse" />
                        ))}
                    </div>
                </CardContent>
            </Card>
        );
    }

    const statCards = [
        {
            title: 'Intentos totales',
            value: stats.total_attempts,
            icon: Eye,
            color: 'text-blue-600',
            bgColor: 'bg-blue-100',
        },
        {
            title: 'Validaciones exitosas',
            value: stats.successful_attempts,
            icon: CheckCircle,
            color: 'text-green-600',
            bgColor: 'bg-green-100',
        },
        {
            title: 'Intentos fallidos',
            value: stats.failed_attempts,
            icon: XCircle,
            color: 'text-red-600',
            bgColor: 'bg-red-100',
        },
        {
            title: 'Tasa de éxito',
            value: `${stats.success_rate}%`,
            icon: stats.success_rate > 50 ? TrendingUp : TrendingDown,
            color: stats.success_rate > 50 ? 'text-green-600' : 'text-red-600',
            bgColor: stats.success_rate > 50 ? 'bg-green-100' : 'bg-red-100',
        },
    ];

    return (
        <div className="space-y-6">
            {/* Tarjetas de estadísticas */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {statCards.map((stat, index) => {
                    const Icon = stat.icon;
                    return (
                        <Card key={index}>
                            <CardContent className="p-4">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm text-gray-500 mb-1">{stat.title}</p>
                                        <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                                    </div>
                                    <div className={`w-10 h-10 ${stat.bgColor} rounded-full flex items-center justify-center`}>
                                        <Icon className={`w-5 h-5 ${stat.color}`} />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>

            {/* Estadísticas temporales */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card>
                    <CardContent className="p-4 text-center">
                        <Calendar className="w-6 h-6 text-gray-400 mx-auto mb-2" />
                        <p className="text-2xl font-bold text-gray-900">{stats.last_24h}</p>
                        <p className="text-sm text-gray-500">Últimas 24 horas</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-4 text-center">
                        <Calendar className="w-6 h-6 text-gray-400 mx-auto mb-2" />
                        <p className="text-2xl font-bold text-gray-900">{stats.last_7d}</p>
                        <p className="text-sm text-gray-500">Últimos 7 días</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-4 text-center">
                        <Calendar className="w-6 h-6 text-gray-400 mx-auto mb-2" />
                        <p className="text-2xl font-bold text-gray-900">{stats.last_30d}</p>
                        <p className="text-sm text-gray-500">Últimos 30 días</p>
                    </CardContent>
                </Card>
            </div>

            {/* Top certificados validados */}
            {stats.top_certificates.length > 0 && (
                <Card>
                    <CardHeader>
                        <CardTitle>Certificados más validados</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-3">
                            {stats.top_certificates.map((cert, index) => (
                                <div
                                    key={index}
                                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                                >
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <span className="text-sm font-medium text-gray-500">#{index + 1}</span>
                                            <p className="font-medium text-gray-900">{cert.certificate__participant_name}</p>
                                        </div>
                                        <p className="text-sm text-gray-600">{cert.certificate__course_name}</p>
                                        <p className="text-xs text-gray-400 font-mono">{cert.certificate__certificate_code}</p>
                                    </div>
                                    <Badge variant="primary" size="md">
                                        {cert.count} validaciones
                                    </Badge>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
    );
};

ValidationStats.displayName = 'ValidationStats';
