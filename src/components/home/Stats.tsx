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
        <section className="py-32 bg-white dark:bg-navy-950 transition-colors duration-500">
            <div className="container-custom">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-16 md:gap-12">
                    {stats.map((stat, index) => (
                        <div
                            key={index}
                            className="text-center space-y-6 group animate-fade-in"
                            style={{ animationDelay: `${index * 100}ms` }}
                        >
                            <div className="text-primary-500 dark:text-primary-400 mb-8 flex justify-center transform group-hover:scale-125 transition-transform duration-500">
                                {stat.icon}
                            </div>
                            <div className="text-6xl md:text-7xl font-black text-navy-700 dark:text-white tracking-tighter transition-colors duration-500">
                                <Counter target={stat.target} suffix={stat.suffix} />
                            </div>
                            <div className="text-sm font-black uppercase tracking-[0.4em] text-gray-400 dark:text-gray-500 group-hover:text-primary-500 dark:group-hover:text-primary-400 transition-colors duration-500">
                                {stat.label}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

Stats.displayName = 'Stats';
