'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Tabs } from '@/components/ui/Tabs';
import { CourseDetails } from '@/components/courses/CourseDetails';
import { ArrowLeft, Edit, Trash2, Users, Calendar, Clock, DollarSign } from 'lucide-react';
import { coursesAPI } from '@/services/api/courses.api';
import { Course } from '@/types';
import { formatDate, formatCurrency } from '@/utils/formatters';
import toast from 'react-hot-toast';

export default function AdminCourseDetailPage() {
    const params = useParams() as { id: string };
    const router = useRouter();
    const [course, setCourse] = useState<Course | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (params.id) {
            console.log('Fetching course with ID/Slug:', params.id);
            fetchCourse();
        }
    }, [params.id]);

    const fetchCourse = async () => {
        try {
            const response = await coursesAPI.getCourse(params.id);
            console.log('Course API Response:', response);
            setCourse(response);
        } catch (error) {
            console.error('Error fetching course:', error);
            toast.error('Error al cargar el curso');
        } finally {
            setIsLoading(false);
        }
    };

    const handleDelete = async () => {
        if (confirm('¿Estás seguro de eliminar este curso?')) {
            try {
                // Llamada a API para eliminar curso
                toast.success('Curso eliminado');
                router.push('/admin/courses');
            } catch (error) {
                toast.error('Error al eliminar curso');
            }
        }
    };

    if (isLoading || !course) {
        return (
            <div className="flex justify-center items-center py-12">
                <div className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" />
            </div>
        );
    }

    const tabs = [
        {
            key: 'details',
            label: 'Detalles',
            content: <CourseDetails course={course} isEnrolled={false} />,
        },
        {
            key: 'stats',
            label: 'Estadísticas',
            content: (
                <div className="space-y-10 py-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <div className="bg-gray-50 dark:bg-navy-800/50 p-6 rounded-3xl text-center border border-gray-100 dark:border-navy-700 shadow-sm transition-all hover:shadow-md">
                            <div className="bg-primary-100 dark:bg-primary-500/20 w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                <Users className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                            </div>
                            <p className="text-3xl font-black text-navy-800 dark:text-white tracking-tighter">{course.enrollment_count}</p>
                            <p className="text-xs font-bold text-gray-500 dark:text-navy-500 uppercase tracking-widest mt-1">Inscritos</p>
                        </div>
                        <div className="bg-gray-50 dark:bg-navy-800/50 p-6 rounded-3xl text-center border border-gray-100 dark:border-navy-700 shadow-sm transition-all hover:shadow-md">
                            <div className="bg-emerald-100 dark:bg-emerald-500/20 w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                <DollarSign className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                            </div>
                            <p className="text-3xl font-black text-navy-800 dark:text-white tracking-tighter">{formatCurrency(course.price)}</p>
                            <p className="text-xs font-bold text-gray-500 dark:text-navy-500 uppercase tracking-widest mt-1">Precio Base</p>
                        </div>
                        <div className="bg-gray-50 dark:bg-navy-800/50 p-6 rounded-3xl text-center border border-gray-100 dark:border-navy-700 shadow-sm transition-all hover:shadow-md">
                            <div className="bg-blue-100 dark:bg-blue-500/20 w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                <Calendar className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                            </div>
                            <p className="text-3xl font-black text-navy-800 dark:text-white tracking-tighter">{formatDate(course.start_date)}</p>
                            <p className="text-xs font-bold text-gray-500 dark:text-navy-500 uppercase tracking-widest mt-1">Fecha de Inicio</p>
                        </div>
                        <div className="bg-gray-50 dark:bg-navy-800/50 p-6 rounded-3xl text-center border border-gray-100 dark:border-navy-700 shadow-sm transition-all hover:shadow-md">
                            <div className="bg-amber-100 dark:bg-amber-500/20 w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                <Clock className="w-6 h-6 text-amber-600 dark:text-amber-400" />
                            </div>
                            <p className="text-3xl font-black text-navy-800 dark:text-white tracking-tighter">{course.duration_hours}</p>
                            <p className="text-xs font-bold text-gray-500 dark:text-navy-500 uppercase tracking-widest mt-1">Horas Totales</p>
                        </div>
                    </div>

                    <div className="border-t border-gray-100 dark:border-navy-800 pt-10">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-8 h-1 bg-primary-500 rounded-full"></div>
                            <h3 className="text-xl font-black text-navy-800 dark:text-white uppercase tracking-tighter">Participantes Inscritos</h3>
                        </div>
                        <div className="bg-gray-50/50 dark:bg-navy-800/30 rounded-[2rem] border-2 border-dashed border-gray-200 dark:border-navy-700 p-12 text-center">
                            <p className="text-gray-500 dark:text-navy-500 font-bold">Aún no hay participantes inscritos en este programa.</p>
                        </div>
                    </div>
                </div>
            ),
        },
    ];

    return (
        <div className="space-y-8 max-w-7xl mx-auto pb-20 animate-fade-in">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <Button
                    variant="ghost"
                    onClick={() => router.back()}
                    leftIcon={<ArrowLeft className="w-4 h-4" />}
                    className="hover:bg-gray-100 dark:hover:bg-navy-800 rounded-2xl font-bold text-gray-600 dark:text-navy-400 transition-all"
                >
                    Volver al listado
                </Button>
                <div className="flex gap-3 w-full md:w-auto">
                    <Button 
                        variant="outline" 
                        onClick={() => router.push(`/admin/courses/${course.id}/edit`)} 
                        leftIcon={<Edit className="w-4 h-4" />}
                        className="flex-1 md:flex-none rounded-2xl border-2 dark:border-navy-700 dark:hover:bg-navy-800 font-bold px-8 transition-all"
                    >
                        Editar Curso
                    </Button>
                    <Button 
                        variant="danger" 
                        onClick={handleDelete} 
                        leftIcon={<Trash2 className="w-4 h-4" />}
                        className="flex-1 md:flex-none rounded-2xl font-bold px-8 shadow-lg shadow-red-500/20 transition-all"
                    >
                        Eliminar
                    </Button>
                </div>
            </div>

            <Card className="rounded-[2.5rem] border-none shadow-2xl overflow-hidden bg-white dark:bg-navy-900 transition-colors duration-300">
                <CardHeader className="bg-gray-50/50 dark:bg-navy-800/50 border-b border-gray-100 dark:border-navy-800 p-8 md:p-10 transition-colors">
                    <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                        <div className="space-y-2">
                            <div className="flex items-center gap-2 text-primary-600 dark:text-primary-400 font-black text-[10px] uppercase tracking-[0.3em] transition-colors">
                                <Badge variant="primary" className="rounded-full px-3">{course.category?.name || 'General'}</Badge>
                                <span>•</span>
                                <span>{course.code}</span>
                            </div>
                            <CardTitle className="text-3xl md:text-4xl font-black text-navy-800 dark:text-white tracking-tighter transition-colors">
                                {course.title}
                            </CardTitle>
                        </div>
                        <Badge 
                            variant={course.status === 'PUBLISHED' ? 'success' : 'default'}
                            className="rounded-full px-6 py-2 font-black uppercase tracking-widest text-[10px] shadow-lg"
                        >
                            {course.status === 'PUBLISHED' ? 'Publicado' : 'Borrador'}
                        </Badge>
                    </div>
                </CardHeader>
                <CardContent className="p-0">
                    <Tabs tabs={tabs} defaultActiveKey="details" className="bg-transparent" />
                </CardContent>
            </Card>
        </div>
    );
}
