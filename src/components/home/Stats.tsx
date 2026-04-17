'use client';

import React, { useEffect, useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Award, Users, BookOpen, CheckCircle } from 'lucide-react';

interface StatItem {
    icon: React.ReactNode;
    target: number;
    label: string;
    suffix?: string;
}

const stats: StatItem[] = [
    { icon: <Award className="w-8 h-8" />, target: 5000, label: 'Certificados Emitidos', suffix: '+' },
    { icon: <Users className="w-8 h-8" />, target: 3000, label: 'Profesionales Certificados', suffix: '+' },
    { icon: <BookOpen className="w-8 h-8" />, target: 100, label: 'Cursos Disponibles', suffix: '+' },
    { icon: <CheckCircle className="w-8 h-8" />, target: 99, label: 'Satisfacción', suffix: '%' },
];

const Counter: React.FC<{ target: number; suffix?: string }> = ({ target, suffix }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        const duration = 2000;
        const steps = 60;
        const increment = target / steps;
        let current = 0;
        let step = 0;

        const timer = setInterval(() => {
            step++;
            current += increment;
            if (step >= steps) {
                setCount(target);
                clearInterval(timer);
            } else {
                setCount(Math.floor(current));
            }
        }, duration / steps);

        return () => clearInterval(timer);
    }, [target]);

    return (
        <span>
            {count.toLocaleString()}
            {suffix}
        </span>
    );
};

export const Stats: React.FC = () => {
    return (
        <section className="py-20 bg-gray-50">
            <div className="container-custom">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {stats.map((stat, index) => (
                        <Card
                            key={index}
                            variant="elevated"
                            className="p-6 text-center hover:shadow-xl transition-shadow animate-fade-in"
                            style={{ animationDelay: `${index * 100}ms` }}
                        >
                            <div className="text-primary-500 mb-4 flex justify-center">
                                {stat.icon}
                            </div>
                            <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                                <Counter target={stat.target} suffix={stat.suffix} />
                            </div>
                            <div className="text-sm text-gray-600">{stat.label}</div>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
};

Stats.displayName = 'Stats';
