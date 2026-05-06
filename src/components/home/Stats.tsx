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
        <section className="py-24 bg-white">
            <div className="container-custom">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-8">
                    {stats.map((stat, index) => (
                        <div
                            key={index}
                            className="text-center space-y-4 group animate-fade-in"
                            style={{ animationDelay: `${index * 100}ms` }}
                        >
                            <div className="text-blue-500 mb-6 flex justify-center transform group-hover:scale-110 transition-transform duration-500">
                                {stat.icon}
                            </div>
                            <div className="text-5xl md:text-6xl font-black text-gray-900 tracking-tighter">
                                <Counter target={stat.target} suffix={stat.suffix} />
                            </div>
                            <div className="text-xs font-black uppercase tracking-[0.3em] text-gray-400 group-hover:text-blue-600 transition-colors duration-500">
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
