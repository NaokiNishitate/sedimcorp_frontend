'use client';

import React from 'react';
import { Card, CardContent } from '@/components/ui/Card';
import { cn } from '@/utils/helpers';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface StatsCardProps {
    title: string;
    value: string | number;
    icon: React.ReactNode;
    trend?: {
        value: number;
        isPositive: boolean;
        label: string;
    };
    variant?: 'default' | 'primary' | 'success' | 'warning' | 'danger';
    className?: string;
}

const variantClasses = {
    default: 'bg-white',
    primary: 'bg-gradient-primary text-white',
    success: 'bg-gradient-to-r from-green-500 to-green-600 text-white',
    warning: 'bg-gradient-to-r from-yellow-500 to-yellow-600 text-white',
    danger: 'bg-gradient-to-r from-red-500 to-red-600 text-white',
};

const iconVariantClasses = {
    default: 'bg-primary-100 text-primary-600',
    primary: 'bg-white/20 text-white',
    success: 'bg-white/20 text-white',
    warning: 'bg-white/20 text-white',
    danger: 'bg-white/20 text-white',
};

export const StatsCard: React.FC<StatsCardProps> = ({
    title,
    value,
    icon,
    trend,
    variant = 'default',
    className,
}) => {
    return (
        <Card className={cn(variantClasses[variant], className)}>
            <CardContent className="p-6">
                <div className="flex items-center justify-between">
                    <div>
                        <p className={cn(
                            'text-sm font-medium mb-1',
                            variant === 'default' ? 'text-gray-500' : 'text-white/80'
                        )}>
                            {title}
                        </p>
                        <p className={cn(
                            'text-2xl font-bold',
                            variant === 'default' ? 'text-gray-900' : 'text-white'
                        )}>
                            {value}
                        </p>
                        {trend && (
                            <div className="flex items-center gap-1 mt-2">
                                {trend.isPositive ? (
                                    <TrendingUp className="w-3 h-3 text-green-500" />
                                ) : (
                                    <TrendingDown className="w-3 h-3 text-red-500" />
                                )}
                                <span className={cn(
                                    'text-xs',
                                    trend.isPositive ? 'text-green-600' : 'text-red-600'
                                )}>
                                    {trend.value}% {trend.label}
                                </span>
                            </div>
                        )}
                    </div>
                    <div className={cn(
                        'w-12 h-12 rounded-full flex items-center justify-center',
                        iconVariantClasses[variant]
                    )}>
                        {icon}
                    </div>
                </div>
            </CardContent>
        </Card>
    );
};

StatsCard.displayName = 'StatsCard';
