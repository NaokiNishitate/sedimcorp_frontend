'use client';

import React, { useState } from 'react';
import { useCourses } from '@/hooks/useCourses';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Tabs, TabPanel } from '@/components/ui/Tabs';
import { CourseCard } from '@/components/courses/CourseCard';
import { Badge } from '@/components/ui/Badge';
import { BookOpen, CheckCircle, Clock, Calendar } from 'lucide-react';
import { formatDate } from '@/utils/formatters';

export default function MyCoursesPage() {
    const { enrollments, isLoading } = useCourses({ autoFetch: true });
    const [activeTab, setActiveTab] = useState('in-progress');

    const inProgress = enrollments.filter(e => e.status === 'IN_PROGRESS' || e.status === 'CONFIRMED');
    const completed = enrollments.filter(e => e.status === 'COMPLETED');

    const tabs = [
        {
            key: 'in-progress',
            label: `En progreso (${inProgress.length})`,
            content: (
                <div className="space-y-4">
                    {inProgress.length === 0 ? (
                        <div className="text-center py-12">
                            <BookOpen className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                            <p className="text-gray-500">No tienes cursos en progreso</p>
                        </div>
                    ) : (
                        inProgress.map((enrollment) => (
                            <CourseCard
                                key={enrollment.id}
                                course={enrollment.course}
                                variant="list"
                                showEnrollButton={false}
                            />
                        ))
                    )}
                </div>
            ),
        },
        {
            key: 'completed',
            label: `Completados (${completed.length})`,
            content: (
                <div className="space-y-4">
                    {completed.length === 0 ? (
                        <div className="text-center py-12">
                            <CheckCircle className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                            <p className="text-gray-500">No has completado ningún curso aún</p>
                        </div>
                    ) : (
                        completed.map((enrollment) => (
                            <CourseCard
                                key={enrollment.id}
                                course={enrollment.course}
                                variant="list"
                                showEnrollButton={false}
                            />
                        ))
                    )}
                </div>
            ),
        },
    ];

    if (isLoading) {
        return (
            <div className="flex justify-center items-center py-12">
                <div className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" />
            </div>
        );
    }

    return (
        <div className="space-y-10 pb-20">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="space-y-1">
                    <div className="flex items-center gap-2 mb-2">
                        <div className="w-8 h-1 bg-primary-500 rounded-full"></div>
                        <span className="text-[10px] font-black text-primary-600 dark:text-primary-400 uppercase tracking-[0.3em]">Aula Virtual</span>
                    </div>
                    <h1 className="text-5xl font-black text-navy-700 dark:text-white tracking-tighter uppercase leading-none">Mis Cursos</h1>
                    <p className="text-gray-500 dark:text-navy-500 font-bold max-w-lg">Gestiona tu progreso académico y accede a tus materiales de estudio en un solo lugar.</p>
                </div>
            </div>

            {/* Resumen */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card className="rounded-[32px] border-none shadow-xl bg-white dark:bg-navy-900 group hover:-translate-y-1 transition-all overflow-hidden relative">
                    <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-primary-500/10 rounded-full blur-3xl opacity-20 group-hover:scale-150 transition-all"></div>
                    <CardContent className="p-8 flex items-center gap-6 relative z-10">
                        <div className="w-16 h-16 bg-primary-500/10 text-primary-600 dark:text-primary-400 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform group-hover:rotate-6">
                            <BookOpen className="w-8 h-8" />
                        </div>
                        <div className="space-y-1">
                            <p className="text-4xl font-black text-navy-700 dark:text-white tracking-tighter leading-none">{enrollments.length}</p>
                            <p className="text-[10px] font-black text-gray-400 dark:text-navy-500 uppercase tracking-[0.2em]">Total inscripciones</p>
                        </div>
                    </CardContent>
                </Card>
                <Card className="rounded-[32px] border-none shadow-xl bg-white dark:bg-navy-900 group hover:-translate-y-1 transition-all overflow-hidden relative">
                    <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-yellow-500/10 rounded-full blur-3xl opacity-20 group-hover:scale-150 transition-all"></div>
                    <CardContent className="p-8 flex items-center gap-6 relative z-10">
                        <div className="w-16 h-16 bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform group-hover:rotate-6">
                            <Clock className="w-8 h-8" />
                        </div>
                        <div className="space-y-1">
                            <p className="text-4xl font-black text-navy-700 dark:text-white tracking-tighter leading-none">{inProgress.length}</p>
                            <p className="text-[10px] font-black text-gray-400 dark:text-navy-500 uppercase tracking-[0.2em]">En progreso</p>
                        </div>
                    </CardContent>
                </Card>
                <Card className="rounded-[32px] border-none shadow-xl bg-white dark:bg-navy-900 group hover:-translate-y-1 transition-all overflow-hidden relative">
                    <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-green-500/10 rounded-full blur-3xl opacity-20 group-hover:scale-150 transition-all"></div>
                    <CardContent className="p-8 flex items-center gap-6 relative z-10">
                        <div className="w-16 h-16 bg-green-500/10 text-green-600 dark:text-green-400 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform group-hover:rotate-6">
                            <CheckCircle className="w-8 h-8" />
                        </div>
                        <div className="space-y-1">
                            <p className="text-4xl font-black text-navy-700 dark:text-white tracking-tighter leading-none">{completed.length}</p>
                            <p className="text-[10px] font-black text-gray-400 dark:text-navy-500 uppercase tracking-[0.2em]">Cursos completados</p>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Lista de cursos por pestañas */}
            <Card className="rounded-[32px] border-none shadow-2xl overflow-hidden bg-white dark:bg-navy-900">
                <CardHeader className="p-8 pb-4">
                    <CardTitle className="text-xl font-black text-navy-700 dark:text-white uppercase tracking-tighter">Mi Biblioteca de Aprendizaje</CardTitle>
                </CardHeader>
                <CardContent className="p-8 pt-4">
                    <Tabs
                        tabs={tabs}
                        defaultActiveKey={activeTab}
                        onChange={(key) => setActiveTab(key)}
                    />
                </CardContent>
            </Card>
        </div>
    );
}
