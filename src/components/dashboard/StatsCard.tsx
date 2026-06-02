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
    default: 'bg-white dark:bg-navy-900 shadow-[0_10px_40px_rgba(0,0,0,0.04)] border-gray-50 dark:border-navy-800',
    primary: 'bg-navy-900 dark:bg-blue-600 text-white shadow-xl',
    success: 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 border-green-100 dark:border-green-800',
    warning: 'bg-yellow-50 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-400 border-yellow-100 dark:border-yellow-800',
    danger: 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 border-red-100 dark:border-red-800',
};

const iconVariantClasses = {
    default: 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400',
    primary: 'bg-blue-500/20 dark:bg-white/10 text-blue-400 dark:text-blue-200',
    success: 'bg-white dark:bg-navy-800 text-green-600 dark:text-green-400 shadow-sm',
    warning: 'bg-white dark:bg-navy-800 text-yellow-600 dark:text-yellow-400 shadow-sm',
    danger: 'bg-white dark:bg-navy-800 text-red-600 dark:text-red-400 shadow-sm',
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
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/20 dark:bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-700"></div>
            )}
            
            <CardContent className="p-8 relative z-10">
                <div className="flex items-center justify-between">
                    <div className="space-y-2">
                        <p className={cn(
                            'text-xs font-black uppercase tracking-widest transition-colors',
                            variant === 'default' ? 'text-gray-400 dark:text-gray-500' : 
                            variant === 'primary' ? 'text-blue-300' : 'opacity-80'
                        )}>
                            {title}
                        </p>
                        <p className={cn(
                            'text-3xl font-black tracking-tighter transition-colors',
                            variant === 'default' ? 'text-navy-700 dark:text-white' : 'text-white'
                        )}>
                            {value}
                        </p>
                        {trend && (
                            <div className="flex items-center gap-2 pt-2">
                                <div className={cn(
                                    "flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-black uppercase tracking-wider transition-colors",
                                    trend.isPositive 
                                        ? "bg-green-500/10 text-green-600 dark:text-green-400" 
                                        : "bg-red-500/10 text-red-600 dark:text-red-400"
                                )}>
                                    {trend.isPositive ? (
                                        <TrendingUp className="w-3 h-3" />
                                    ) : (
                                        <TrendingDown className="w-3 h-3" />
                                    )}
                                    <span>{trend.value}%</span>
                                </div>
                                <span className={cn(
                                    'text-[10px] font-bold transition-colors',
                                    variant === 'default' ? 'text-gray-400 dark:text-gray-500' : 'text-white/40'
                                )}>
                                    {trend.label}
                                </span>
                            </div>
                        )}
                    </div>
                    <div className={cn(
                        'w-16 h-16 rounded-[24px] flex items-center justify-center transition-all group-hover:scale-110 duration-300',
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
