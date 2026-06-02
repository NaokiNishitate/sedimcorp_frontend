'use client';

import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { UserActivity } from '@/types';
import { formatRelativeTime } from '@/utils/formatters';
import { Download, CheckCircle, CreditCard, UserPlus, Award } from 'lucide-react';
import Link from 'next/link';

interface RecentActivityProps {
    activities: UserActivity[];
    isLoading?: boolean;
    maxItems?: number;
}

const activityConfig: Record<string, { icon: any; label: string; variant: 'info' | 'success' | 'primary' | 'warning' | 'default' }> = {
    LOGIN: { icon: UserPlus, label: 'Inicio de sesión', variant: 'info' },
    CERTIFICATE_DOWNLOAD: { icon: Download, label: 'Descarga de certificado', variant: 'success' },
    CERTIFICATE_VALIDATED: { icon: CheckCircle, label: 'Certificado validado', variant: 'primary' },
    PAYMENT: { icon: CreditCard, label: 'Pago realizado', variant: 'warning' },
    COURSE_COMPLETED: { icon: Award, label: 'Curso completado', variant: 'success' },
};

export const RecentActivity: React.FC<RecentActivityProps> = ({
    activities,
    isLoading = false,
    maxItems = 5,
}) => {
    const displayedActivities = activities.slice(0, maxItems);

    if (isLoading) {
        return (
            <Card className="rounded-[40px] shadow-2xl border-gray-50 dark:border-navy-800 overflow-hidden bg-white dark:bg-navy-900 transition-colors duration-300">
                <CardHeader className="p-8 pb-4">
                    <CardTitle className="text-2xl font-black text-navy-700 dark:text-white tracking-tighter">Actividad Reciente</CardTitle>
                </CardHeader>
                <CardContent className="p-8 pt-4">
                    <div className="space-y-6">
                        {[1, 2, 3].map((i) => (
                            <div key={`skeleton-${i}`} className="flex items-center gap-4 animate-pulse">
                                <div className="w-12 h-12 bg-gray-100 dark:bg-navy-800 rounded-2xl" />
                                <div className="flex-1">
                                    <div className="h-4 bg-gray-100 dark:bg-navy-800 rounded w-3/4 mb-2" />
                                    <div className="h-3 bg-gray-100 dark:bg-navy-800 rounded w-1/2" />
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        );
    }

    if (activities.length === 0) {
        return (
            <Card className="rounded-[40px] shadow-2xl border-gray-50 dark:border-navy-800 overflow-hidden bg-white dark:bg-navy-900 transition-colors duration-300">
                <CardHeader className="p-8 pb-4">
                    <CardTitle className="text-2xl font-black text-navy-700 dark:text-white tracking-tighter">Actividad Reciente</CardTitle>
                </CardHeader>
                <CardContent className="p-8 pt-4">
                    <p className="text-center text-gray-400 dark:text-gray-500 font-medium py-12">No hay actividad reciente para mostrar</p>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card className="rounded-[40px] shadow-2xl border-gray-50 dark:border-navy-800 overflow-hidden bg-white dark:bg-navy-900 transition-colors duration-300">
            <CardHeader className="p-8 pb-4">
                <div className="flex items-center justify-between">
                    <CardTitle className="text-2xl font-black text-navy-700 dark:text-white tracking-tighter">Actividad Reciente</CardTitle>
                    <div className="bg-blue-50 dark:bg-blue-900/30 px-4 py-1.5 rounded-full border border-blue-100 dark:border-blue-800 transition-colors">
                        <span className="text-[10px] font-black text-blue-600 dark:text-blue-400 uppercase tracking-widest">En Tiempo Real</span>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="p-8 pt-4">
                <div className="space-y-6">
                    {displayedActivities.map((activity, index) => {
                        const config = activityConfig[activity.activity_type] || {
                            icon: UserPlus,
                            label: activity.activity_type_display || 'Actividad',
                            variant: 'default',
                        };
                        const Icon = config.icon;

                        return (
                            <div key={activity.id} className="flex items-start gap-4 group animate-fade-in" style={{ animationDelay: `${index * 50}ms` }}>
                                <div className="w-14 h-14 rounded-2xl bg-gray-50 dark:bg-navy-800/50 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-50 dark:group-hover:bg-blue-900/30 group-hover:scale-110 transition-all border border-transparent group-hover:border-blue-100 dark:group-hover:border-blue-800">
                                    <Icon className="w-6 h-6 text-navy-700 dark:text-gray-300 group-hover:text-blue-600 dark:group-hover:text-blue-400" />
                                </div>
                                <div className="flex-1 min-w-0 pt-1">
                                    <div className="flex items-center gap-3 flex-wrap">
                                        <span className="font-black text-navy-700 dark:text-white tracking-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{config.label}</span>
                                        <Badge variant={config.variant as any} size="sm" className="font-black uppercase tracking-widest text-[9px] rounded-lg">
                                            {activity.activity_type_display}
                                        </Badge>
                                    </div>
                                    {activity.description && (
                                        <p className="text-sm text-gray-500 dark:text-gray-400 font-medium mt-1 leading-relaxed">{activity.description}</p>
                                    )}
                                    <div className="flex items-center gap-2 mt-2">
                                        <div className="w-1 h-1 bg-gray-300 dark:bg-navy-700 rounded-full"></div>
                                        <p className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest">
                                            Hace {formatRelativeTime(activity.timestamp)}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {activities.length > maxItems && (
                    <div className="mt-10 pt-6 border-t border-gray-50 dark:border-navy-800 text-center">
                        <Link href="/dashboard/activities" className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400 hover:text-navy-900 dark:hover:text-white transition-all group">
                            <span>Ver todo el historial</span>
                            <div className="w-6 h-6 rounded-full bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center group-hover:translate-x-1 transition-transform">
                                <Download className="w-3 h-3" />
                            </div>
                        </Link>
                    </div>
                )}
            </CardContent>
        </Card>
    );
};

RecentActivity.displayName = 'RecentActivity';
