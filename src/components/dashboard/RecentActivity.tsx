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
            <Card>
                <CardHeader>
                    <CardTitle>Actividad Reciente</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {[1, 2, 3].map((i) => (
                            <div key={`skeleton-${i}`} className="flex items-center gap-3 animate-pulse">
                                <div className="w-10 h-10 bg-gray-200 rounded-full" />
                                <div className="flex-1">
                                    <div className="h-4 bg-gray-200 rounded w-3/4 mb-2" />
                                    <div className="h-3 bg-gray-200 rounded w-1/2" />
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
            <Card>
                <CardHeader>
                    <CardTitle>Actividad Reciente</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-center text-gray-500 py-8">No hay actividad reciente</p>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Actividad Reciente</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {displayedActivities.map((activity) => {
                        const config = activityConfig[activity.activity_type] || {
                            icon: UserPlus,
                            label: activity.activity_type_display || 'Actividad',
                            variant: 'default',
                        };
                        const Icon = config.icon;

                        return (
                            <div key={activity.id} className="flex items-start gap-3">
                                <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0">
                                    <Icon className="w-5 h-5 text-gray-600" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 flex-wrap">
                                        <span className="font-medium text-gray-900">{config.label}</span>
                                        <Badge variant={config.variant as any} size="sm">
                                            {activity.activity_type_display}
                                        </Badge>
                                    </div>
                                    {activity.description && (
                                        <p className="text-sm text-gray-600 mt-0.5">{activity.description}</p>
                                    )}
                                    <p className="text-xs text-gray-400 mt-1">
                                        {formatRelativeTime(activity.timestamp)}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {activities.length > maxItems && (
                    <div className="mt-4 text-center">
                        <Link href="/dashboard/activities" className="text-sm text-primary-600 hover:underline">
                            Ver todas las actividades
                        </Link>
                    </div>
                )}
            </CardContent>
        </Card>
    );
};

RecentActivity.displayName = 'RecentActivity';
