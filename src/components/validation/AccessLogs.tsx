'use client';

import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Table } from '@/components/ui/Table';
import { formatDate, formatRelativeTime } from '@/utils/formatters';
import { Eye, Download, Mail, Share2, Monitor, Smartphone } from 'lucide-react';

interface AccessLog {
    id: string;
    certificate_code: string;
    access_type: 'VIEW' | 'DOWNLOAD' | 'EMAIL' | 'SHARE';
    ip_address: string;
    user_agent: string;
    timestamp: string;
}

interface AccessLogsProps {
    logs: AccessLog[];
    isLoading?: boolean;
}

const accessTypeConfig: Record<string, { label: string; icon: React.ReactNode; variant: 'info' | 'success' | 'warning' | 'default' }> = {
    VIEW: { label: 'Visualización', icon: <Eye className="w-3 h-3" />, variant: 'info' },
    DOWNLOAD: { label: 'Descarga', icon: <Download className="w-3 h-3" />, variant: 'success' },
    EMAIL: { label: 'Envío por email', icon: <Mail className="w-3 h-3" />, variant: 'warning' },
    SHARE: { label: 'Compartido', icon: <Share2 className="w-3 h-3" />, variant: 'default' },
};

const getDeviceType = (userAgent: string): { type: string; icon: React.ReactNode } => {
    if (/mobile/i.test(userAgent)) {
        return { type: 'Móvil', icon: <Smartphone className="w-3 h-3" /> };
    }
    return { type: 'Desktop', icon: <Monitor className="w-3 h-3" /> };
};

const columns = [
    {
        key: 'access_type',
        title: 'Tipo',
        render: (value: string) => {
            const config = accessTypeConfig[value] || { label: value, icon: null, variant: 'default' };
            return (
                <Badge variant={config.variant} size="sm">
                    <span className="flex items-center gap-1">
                        {config.icon}
                        {config.label}
                    </span>
                </Badge>
            );
        },
    },
    {
        key: 'ip_address',
        title: 'IP',
        render: (value: string) => <span className="font-mono text-xs">{value}</span>,
    },
    {
        key: 'user_agent',
        title: 'Dispositivo',
        render: (value: string) => {
            const device = getDeviceType(value);
            return (
                <span className="flex items-center gap-1 text-xs">
                    {device.icon}
                    {device.type}
                </span>
            );
        },
    },
    {
        key: 'timestamp',
        title: 'Fecha',
        render: (value: string) => (
            <div>
                <p className="text-sm">{formatDate(value)}</p>
                <p className="text-xs text-gray-400">{formatRelativeTime(value)}</p>
            </div>
        ),
    },
];

export const AccessLogs: React.FC<AccessLogsProps> = ({
    logs,
    isLoading = false,
}) => {
    if (isLoading) {
        return (
            <Card>
                <CardHeader>
                    <CardTitle>Registro de Accesos</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-3">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="h-16 bg-gray-100 rounded animate-pulse" />
                        ))}
                    </div>
                </CardContent>
            </Card>
        );
    }

    if (logs.length === 0) {
        return (
            <Card>
                <CardHeader>
                    <CardTitle>Registro de Accesos</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="text-center py-8">
                        <Eye className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                        <p className="text-gray-500">No hay registros de acceso</p>
                    </div>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Registro de Accesos</CardTitle>
            </CardHeader>
            <CardContent>
                <Table
                    columns={columns}
                    data={logs}
                    emptyMessage="No hay registros de acceso"
                />
            </CardContent>
        </Card>
    );
};

AccessLogs.displayName = 'AccessLogs';
