'use client';

import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Enrollment } from '@/types';
import { formatDate, formatRelativeDate } from '@/utils/formatters';
import { Calendar, Clock, MapPin, Video, ChevronRight } from 'lucide-react';
import Link from 'next/link';

interface UpcomingCoursesProps {
    enrollments: Enrollment[];
    isLoading?: boolean;
    maxItems?: number;
}

export const UpcomingCourses: React.FC<UpcomingCoursesProps> = ({
    enrollments,
    isLoading = false,
    maxItems = 3,
}) => {
    const activeEnrollments = enrollments.filter(
        (e) => e.status === 'CONFIRMED' || e.status === 'IN_PROGRESS'
    );
    const upcoming = activeEnrollments.slice(0, maxItems);

    if (isLoading) {
        return (
            <Card>
                <CardHeader>
                    <CardTitle>Próximos Cursos</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {[1, 2].map((i) => (
                            <div key={i} className="animate-pulse">
                                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2" />
                                <div className="h-3 bg-gray-200 rounded w-1/2" />
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        );
    }

    if (upcoming.length === 0) {
        return (
            <Card>
                <CardHeader>
                    <CardTitle>Próximos Cursos</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-center text-gray-500 py-8">
                        No tienes cursos próximos
                    </p>
                    <div className="text-center">
                        <Link href="/courses">
                            <Button variant="outline" size="sm">
                                Explorar cursos
                            </Button>
                        </Link>
                    </div>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Próximos Cursos</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {upcoming.map((enrollment) => {
                        const course = enrollment.course;
                        const startDate = new Date(course.start_date);
                        const isSoon = startDate.getTime() - new Date().getTime() < 7 * 24 * 60 * 60 * 1000;

                        return (
                            <div
                                key={enrollment.id}
                                className="border border-gray-100 rounded-lg p-4 hover:shadow-md transition-shadow"
                            >
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="font-semibold text-gray-900">{course.title}</h3>
                                    {isSoon && (
                                        <Badge variant="warning" size="sm" dot>
                                            Próximamente
                                        </Badge>
                                    )}
                                </div>

                                <div className="space-y-2 text-sm text-gray-600">
                                    <div className="flex items-center gap-2">
                                        <Calendar className="w-4 h-4" />
                                        <span>Inicia: {formatDate(course.start_date)}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Clock className="w-4 h-4" />
                                        <span>{formatRelativeDate(course.start_date)}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        {course.modality === 'ONLINE' || course.modality === 'ONLINE_ASYNC' ? (
                                            <Video className="w-4 h-4" />
                                        ) : (
                                            <MapPin className="w-4 h-4" />
                                        )}
                                        <span>
                                            {course.modality === 'ONLINE' || course.modality === 'ONLINE_ASYNC'
                                                ? 'En línea'
                                                : 'Presencial'}
                                        </span>
                                    </div>
                                </div>

                                <Link href={`/courses/${course.slug}`}>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        rightIcon={<ChevronRight className="w-4 h-4" />}
                                        className="mt-3"
                                    >
                                        Ver detalles
                                    </Button>
                                </Link>
                            </div>
                        );
                    })}
                </div>

                {activeEnrollments.length > maxItems && (
                    <div className="mt-4 text-center">
                        <Link href="/dashboard/courses" className="text-sm text-primary-600 hover:underline">
                            Ver todos los cursos
                        </Link>
                    </div>
                )}
            </CardContent>
        </Card>
    );
};

UpcomingCourses.displayName = 'UpcomingCourses';
