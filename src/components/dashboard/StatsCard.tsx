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
    default: 'bg-white shadow-[0_10px_40px_rgba(0,0,0,0.04)] border-gray-50',
    primary: 'bg-navy-900 text-white shadow-xl',
    success: 'bg-green-50 text-green-700 border-green-100',
    warning: 'bg-yellow-50 text-yellow-700 border-yellow-100',
    danger: 'bg-red-50 text-red-700 border-red-100',
};

const iconVariantClasses = {
    default: 'bg-blue-50 text-blue-600',
    primary: 'bg-blue-500/20 text-blue-400',
    success: 'bg-white text-green-600 shadow-sm',
    warning: 'bg-white text-yellow-600 shadow-sm',
    danger: 'bg-white text-red-600 shadow-sm',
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
        <Card className={cn("rounded-[32px] border transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl overflow-hidden relative group", variantClasses[variant], className)}>
            {variant === 'primary' && (
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-700"></div>
            )}
            
            <CardContent className="p-8 relative z-10">
                <div className="flex items-center justify-between">
                    <div className="space-y-2">
                        <p className={cn(
                            'text-xs font-black uppercase tracking-widest',
                            variant === 'default' ? 'text-gray-400' : 
                            variant === 'primary' ? 'text-blue-300' : 'opacity-80'
                        )}>
                            {title}
                        </p>
                        <p className={cn(
                            'text-3xl font-black tracking-tighter',
                            variant === 'default' ? 'text-navy-700' : 'text-white'
                        )}>
                            {value}
                        </p>
                        {trend && (
                            <div className="flex items-center gap-2 pt-2">
                                <div className={cn(
                                    "flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-black uppercase tracking-wider",
                                    trend.isPositive 
                                        ? "bg-green-500/10 text-green-600" 
                                        : "bg-red-500/10 text-red-600"
                                )}>
                                    {trend.isPositive ? (
                                        <TrendingUp className="w-3 h-3" />
                                    ) : (
                                        <TrendingDown className="w-3 h-3" />
                                    )}
                                    <span>{trend.value}%</span>
                                </div>
                                <span className={cn(
                                    'text-[10px] font-bold',
                                    variant === 'default' ? 'text-gray-400' : 'text-white/40'
                                )}>
                                    {trend.label}
                                </span>
                            </div>
                        )}
                    </div>
                    <div className={cn(
                        'w-16 h-16 rounded-[24px] flex items-center justify-center transition-transform group-hover:scale-110 duration-300',
                        iconVariantClasses[variant]
                    )}>
                        {React.isValidElement(icon) 
                            ? React.cloneElement(icon as React.ReactElement<any>, { className: 'w-8 h-8' }) 
                            : icon
                        }
                    </div>
                </div>
            </CardContent>
        </Card>
    );
};

StatsCard.displayName = 'StatsCard';
