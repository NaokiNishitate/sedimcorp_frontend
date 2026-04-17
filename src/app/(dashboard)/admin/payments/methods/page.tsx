'use client';

import React, { useEffect, useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Table } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { Input } from '@/components/ui/Input';
import { Plus, Edit, Trash2, Eye, Smartphone, CreditCard, Building } from 'lucide-react';
import { paymentsAPI } from '@/services/api/payments.api';
import { PaymentMethod } from '@/types';
import { Modal } from '@/components/ui/Modal';
import toast from 'react-hot-toast';

const methodIcons: Record<string, React.ReactNode> = {
    YAPE: <Smartphone className="w-4 h-4" />,
    PLIN: <Smartphone className="w-4 h-4" />,
    IZIPAY: <CreditCard className="w-4 h-4" />,
    TRANSFER: <Building className="w-4 h-4" />,
    CASH: <Building className="w-4 h-4" />,
};

export default function PaymentMethodsPage() {
    const [methods, setMethods] = useState<PaymentMethod[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [modalOpen, setModalOpen] = useState(false);
    const [selectedMethod, setSelectedMethod] = useState<PaymentMethod | null>(null);
    const [modalType, setModalType] = useState<'create' | 'edit'>('create');

    useEffect(() => {
        fetchMethods();
    }, []);

    const fetchMethods = async () => {
        setIsLoading(true);
        try {
            const response = await paymentsAPI.getPaymentMethods();
            setMethods(response);
        } catch (error) {
            toast.error('Error al cargar métodos de pago');
        } finally {
            setIsLoading(false);
        }
    };

    const handleToggleStatus = async (method: PaymentMethod) => {
        try {
            await paymentsAPI.updatePaymentMethod(method.id, { is_active: !method.is_active });
            toast.success(`Método ${method.is_active ? 'desactivado' : 'activado'}`);
            fetchMethods();
        } catch (error) {
            toast.error('Error al cambiar estado');
        }
    };

    const columns = [
        {
            key: 'icon',
            title: '',
            render: (_: any, record: PaymentMethod) => (
                <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                    {methodIcons[record.code] || <CreditCard className="w-4 h-4" />}
                </div>
            ),
        },
        {
            key: 'name',
            title: 'Método de pago',
            render: (value: string, record: PaymentMethod) => (
                <div>
                    <p className="font-medium text-gray-900">{value}</p>
                    <p className="text-xs text-gray-500 font-mono">{record.code}</p>
                </div>
            ),
        },
        {
            key: 'min_amount',
            title: 'Monto mínimo',
            render: (value: number) => `S/ ${value.toFixed(2)}`,
        },
        {
            key: 'max_amount',
            title: 'Monto máximo',
            render: (value: number | null) => value ? `S/ ${value.toFixed(2)}` : 'Ilimitado',
        },
        {
            key: 'commission_percentage',
            title: 'Comisión',
            render: (value: number, record: PaymentMethod) => `${value}% + S/ ${record.commission_fixed.toFixed(2)}`,
        },
        {
            key: 'is_active',
            title: 'Estado',
            render: (value: boolean) => (
                <Badge variant={value ? 'success' : 'danger'}>
                    {value ? 'Activo' : 'Inactivo'}
                </Badge>
            ),
        },
        {
            key: 'actions',
            title: 'Acciones',
            render: (_: any, record: PaymentMethod) => (
                <div className="flex gap-2">
                    <Button size="sm" variant="ghost" onClick={() => handleToggleStatus(record)}>
                        {record.is_active ? 'Desactivar' : 'Activar'}
                    </Button>
                    <Button size="sm" variant="ghost" className="text-red-600">
                        <Trash2 className="w-4 h-4" />
                    </Button>
                </div>
            ),
        },
    ];

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-900">Métodos de Pago</h1>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Configuración de Métodos de Pago</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table
                        columns={columns}
                        data={methods}
                        loading={isLoading}
                        emptyMessage="No hay métodos de pago configurados"
                    />
                </CardContent>
            </Card>
        </div>
    );
}
