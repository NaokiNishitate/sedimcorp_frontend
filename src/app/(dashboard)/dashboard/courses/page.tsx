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
        <div className="space-y-6">
            {/* Resumen */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card>
                    <CardContent className="p-4 flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                            <BookOpen className="w-5 h-5 text-primary-600" />
                        </div>
                        <div>
                            <p className="text-2xl font-bold">{enrollments.length}</p>
                            <p className="text-sm text-gray-500">Total inscripciones</p>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-4 flex items-center gap-3">
                        <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                            <Clock className="w-5 h-5 text-yellow-600" />
                        </div>
                        <div>
                            <p className="text-2xl font-bold">{inProgress.length}</p>
                            <p className="text-sm text-gray-500">En progreso</p>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-4 flex items-center gap-3">
                        <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                            <CheckCircle className="w-5 h-5 text-green-600" />
                        </div>
                        <div>
                            <p className="text-2xl font-bold">{completed.length}</p>
                            <p className="text-sm text-gray-500">Completados</p>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Lista de cursos por pestañas */}
            <Card>
                <CardHeader>
                    <CardTitle>Mis Cursos</CardTitle>
                </CardHeader>
                <CardContent>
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
