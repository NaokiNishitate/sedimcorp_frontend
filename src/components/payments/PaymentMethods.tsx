'use client';

import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { PaymentMethod } from '@/types';
import { Smartphone, CreditCard, Building, CheckCircle, AlertCircle } from 'lucide-react';

interface PaymentMethodsProps {
    methods: PaymentMethod[];
    selectedMethodId?: string;
    onSelect: (method: PaymentMethod) => void;
    isLoading?: boolean;
}

const methodIcons = {
    YAPE: Smartphone,
    PLIN: Smartphone,
    IZIPAY: CreditCard,
    TRANSFER: Building,
    CASH: Building,
};

const methodColors = {
    YAPE: 'border-purple-200 bg-purple-50 hover:border-purple-400',
    PLIN: 'border-blue-200 bg-blue-50 hover:border-blue-400',
    IZIPAY: 'border-green-200 bg-green-50 hover:border-green-400',
    TRANSFER: 'border-orange-200 bg-orange-50 hover:border-orange-400',
    CASH: 'border-gray-200 bg-gray-50 hover:border-gray-400',
};

export const PaymentMethods: React.FC<PaymentMethodsProps> = ({
    methods,
    selectedMethodId,
    onSelect,
    isLoading = false,
}) => {
    const [hoveredId, setHoveredId] = useState<string | null>(null);

    if (isLoading) {
        return (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[1, 2, 3].map((i) => (
                    <Card key={i} className="animate-pulse">
                        <div className="h-32 bg-gray-200 rounded-lg" />
                    </Card>
                ))}
            </div>
        );
    }

    if (methods.length === 0) {
        return (
            <Card>
                <CardContent className="text-center py-8">
                    <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                    <p className="text-gray-500">No hay métodos de pago disponibles</p>
                </CardContent>
            </Card>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {methods.map((method) => {
                const Icon = methodIcons[method.code as keyof typeof methodIcons] || CreditCard;
                const isSelected = selectedMethodId === method.id;
                const isHovered = hoveredId === method.id;

                return (
                    <Card
                        key={method.id}
                        variant={isSelected ? 'elevated' : 'default'}
                        className={`cursor-pointer transition-all duration-200 ${methodColors[method.code as keyof typeof methodColors] || 'border-gray-200 hover:border-primary-400'
                            } ${isSelected ? 'ring-2 ring-primary-500 shadow-lg' : ''}`}
                        onMouseEnter={() => setHoveredId(method.id)}
                        onMouseLeave={() => setHoveredId(null)}
                        onClick={() => onSelect(method)}
                    >
                        <CardContent className="p-6">
                            <div className="flex items-start justify-between mb-4">
                                <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center">
                                    <Icon className="w-6 h-6 text-gray-700" />
                                </div>
                                {isSelected && (
                                    <CheckCircle className="w-5 h-5 text-primary-500" />
                                )}
                            </div>

                            <h3 className="text-lg font-semibold text-gray-900 mb-1">{method.name}</h3>
                            <p className="text-sm text-gray-500 mb-3">{method.description}</p>

                            <div className="flex flex-wrap gap-2">
                                {method.min_amount > 0 && (
                                    <Badge variant="info" size="sm">
                                        Mínimo S/ {method.min_amount}
                                    </Badge>
                                )}
                                {method.max_amount && (
                                    <Badge variant="info" size="sm">
                                        Máximo S/ {method.max_amount}
                                    </Badge>
                                )}
                                {method.commission_percentage > 0 && (
                                    <Badge variant="warning" size="sm">
                                        Comisión {method.commission_percentage}%
                                    </Badge>
                                )}
                            </div>

                            {(isHovered || isSelected) && (
                                <Button
                                    variant={isSelected ? 'primary' : 'outline'}
                                    size="sm"
                                    className="mt-4 w-full"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        onSelect(method);
                                    }}
                                >
                                    {isSelected ? 'Seleccionado' : 'Seleccionar'}
                                </Button>
                            )}
                        </CardContent>
                    </Card>
                );
            })}
        </div>
    );
};

PaymentMethods.displayName = 'PaymentMethods';
