'use client';

import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Enrollment } from '@/types';
import { formatDate, formatRelativeDate } from '@/utils/formatters';
import { Calendar, Clock, MapPin, Video, ChevronRight, BookOpen } from 'lucide-react';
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
            <Card className="rounded-[40px] shadow-2xl border-gray-50 overflow-hidden bg-white">
                <CardHeader className="p-8 pb-4">
                    <CardTitle className="text-2xl font-black text-navy-700 tracking-tighter">Próximos Cursos</CardTitle>
                </CardHeader>
                <CardContent className="p-8 pt-4">
                    <div className="space-y-6">
                        {[1, 2].map((i) => (
                            <div key={i} className="animate-pulse flex gap-4">
                                <div className="w-16 h-16 bg-gray-100 rounded-2xl" />
                                <div className="flex-1 space-y-2">
                                    <div className="h-5 bg-gray-100 rounded w-3/4" />
                                    <div className="h-4 bg-gray-100 rounded w-1/2" />
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        );
    }

    if (upcoming.length === 0) {
        return (
            <Card className="rounded-[40px] shadow-2xl border-gray-50 overflow-hidden bg-white">
                <CardHeader className="p-8 pb-4">
                    <CardTitle className="text-2xl font-black text-navy-700 tracking-tighter">Próximos Cursos</CardTitle>
                </CardHeader>
                <CardContent className="p-8 pt-4 flex flex-col items-center text-center py-12">
                    <div className="w-20 h-20 bg-blue-50 rounded-[32px] flex items-center justify-center mb-6">
                        <BookOpen className="w-10 h-10 text-blue-600" />
                    </div>
                    <p className="text-gray-500 font-bold mb-8">No tienes cursos próximos programados</p>
                    <Link href="/courses">
                        <Button className="rounded-2xl px-8 py-6 bg-navy-900 hover:bg-blue-600 font-black uppercase tracking-widest text-xs transition-all shadow-xl shadow-navy-900/10 active:scale-95">
                            Explorar cursos
                        </Button>
                    </Link>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card className="rounded-[40px] shadow-2xl border-gray-50 overflow-hidden bg-white">
            <CardHeader className="p-8 pb-4">
                <div className="flex items-center justify-between">
                    <CardTitle className="text-2xl font-black text-navy-700 tracking-tighter">Próximos Cursos</CardTitle>
                    <div className="bg-blue-50 px-4 py-1.5 rounded-full border border-blue-100">
                        <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Calendario</span>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="p-8 pt-4">
                <div className="space-y-6">
                    {upcoming.map((enrollment) => {
                        const course = enrollment.course;
                        const startDate = new Date(course.start_date);
                        const isSoon = startDate.getTime() - new Date().getTime() < 7 * 24 * 60 * 60 * 1000;

                        return (
                            <div
                                key={enrollment.id}
                                className="group flex items-start gap-5 p-5 rounded-[32px] bg-gray-50/50 hover:bg-white border border-transparent hover:border-gray-100 transition-all hover:shadow-xl"
                            >
                                <div className="w-20 h-20 rounded-[24px] bg-white shadow-sm flex flex-col items-center justify-center border border-gray-100 group-hover:scale-110 transition-transform">
                                    <span className="text-[10px] font-black uppercase text-blue-600 tracking-widest">{startDate.toLocaleString('es-ES', { month: 'short' })}</span>
                                    <span className="text-2xl font-black text-navy-700 leading-none">{startDate.getDate()}</span>
                                </div>

                                <div className="flex-1 min-w-0">
                                    <div className="flex justify-between items-start gap-2 mb-2">
                                        <h3 className="font-black text-navy-700 tracking-tight text-lg group-hover:text-blue-600 transition-colors line-clamp-1">{course.title}</h3>
                                        {isSoon && (
                                            <Badge variant="warning" className="font-black uppercase tracking-widest text-[8px] rounded-lg bg-yellow-400 text-white border-none">
                                                PRONTO
                                            </Badge>
                                        )}
                                    </div>

                                    <div className="grid grid-cols-2 gap-3">
                                        <div className="flex items-center gap-2 text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                                            <Clock className="w-3.5 h-3.5" />
                                            <span>{formatRelativeDate(course.start_date)}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                                            {course.modality === 'ONLINE' || course.modality === 'ONLINE_ASYNC' ? (
                                                <Video className="w-3.5 h-3.5" />
                                            ) : (
                                                <MapPin className="w-3.5 h-3.5" />
                                            )}
                                            <span className="truncate">
                                                {course.modality === 'ONLINE' || course.modality === 'ONLINE_ASYNC'
                                                    ? 'En línea'
                                                    : 'Presencial'}
                                            </span>
                                        </div>
                                    </div>
                                    
                                    <Link href={`/courses/${course.slug}`} className="inline-flex items-center gap-1.5 mt-4 text-[10px] font-black uppercase tracking-widest text-blue-600 hover:text-navy-900 transition-colors">
                                        Ver detalles
                                        <ChevronRight className="w-3 h-3" />
                                    </Link>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {activeEnrollments.length > maxItems && (
                    <div className="mt-10 pt-6 border-t border-gray-50 text-center">
                        <Link href="/dashboard/courses" className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-blue-600 hover:text-navy-900 transition-all group">
                            <span>Ver todos mis cursos</span>
                            <div className="w-6 h-6 rounded-full bg-blue-50 flex items-center justify-center group-hover:translate-x-1 transition-transform">
                                <ChevronRight className="w-3 h-3" />
                            </div>
                        </Link>
                    </div>
                )}
            </CardContent>
        </Card>
    );
};

UpcomingCourses.displayName = 'UpcomingCourses';
