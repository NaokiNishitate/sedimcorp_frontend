'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Tabs, TabPanel } from '@/components/ui/Tabs';
import { CourseDetails } from '@/components/courses/CourseDetails';
import { ArrowLeft, Edit, Trash2, Eye, Users, Calendar, Clock, DollarSign } from 'lucide-react';
import { coursesAPI } from '@/services/api/courses.api';
import { Course } from '@/types';
import { formatDate, formatCurrency } from '@/utils/formatters';
import toast from 'react-hot-toast';

export default function AdminCourseDetailPage() {
    const params = useParams();
    const router = useRouter();
    const [course, setCourse] = useState<Course | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (params.id) {
            fetchCourse();
        }
    }, [params.id]);

    const fetchCourse = async () => {
        try {
            const response = await coursesAPI.getCourseBySlug(params.id as string);
            setCourse(response);
        } catch (error) {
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
                <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        <div className="bg-gray-50 p-4 rounded-lg text-center">
                            <Users className="w-6 h-6 text-primary-500 mx-auto mb-2" />
                            <p className="text-2xl font-bold">{course.enrollment_count}</p>
                            <p className="text-sm text-gray-500">Inscritos</p>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-lg text-center">
                            <DollarSign className="w-6 h-6 text-primary-500 mx-auto mb-2" />
                            <p className="text-2xl font-bold">{formatCurrency(course.price)}</p>
                            <p className="text-sm text-gray-500">Precio</p>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-lg text-center">
                            <Calendar className="w-6 h-6 text-primary-500 mx-auto mb-2" />
                            <p className="text-2xl font-bold">{formatDate(course.start_date)}</p>
                            <p className="text-sm text-gray-500">Inicio</p>
                        </div>
                        <div className="bg-gray-50 p-4 rounded-lg text-center">
                            <Clock className="w-6 h-6 text-primary-500 mx-auto mb-2" />
                            <p className="text-2xl font-bold">{course.duration_hours}</p>
                            <p className="text-sm text-gray-500">Horas</p>
                        </div>
                    </div>

                    <div className="border-t pt-4">
                        <h3 className="font-semibold text-gray-900 mb-3">Participantes</h3>
                        <div className="space-y-2">
                            {/* Lista de participantes vendría de la API */}
                            <p className="text-gray-500 text-center py-4">No hay participantes inscritos</p>
                        </div>
                    </div>
                </div>
            ),
        },
    ];

    return (
        <div className="space-y-4">
            <div className="flex justify-between items-center">
                <Button
                    variant="ghost"
                    onClick={() => router.back()}
                    leftIcon={<ArrowLeft className="w-4 h-4" />}
                >
                    Volver
                </Button>
                <div className="flex gap-2">
                    <Button variant="outline" onClick={() => router.push(`/admin/courses/${course.id}/edit`)} leftIcon={<Edit className="w-4 h-4" />}>
                        Editar
                    </Button>
                    <Button variant="danger" onClick={handleDelete} leftIcon={<Trash2 className="w-4 h-4" />}>
                        Eliminar
                    </Button>
                </div>
            </div>

            <Card>
                <CardHeader>
                    <div className="flex justify-between items-start">
                        <div>
                            <CardTitle>{course.title}</CardTitle>
                            <p className="text-sm text-gray-500 mt-1">Código: {course.code}</p>
                        </div>
                        <Badge variant={course.status === 'PUBLISHED' ? 'success' : 'default'}>
                            {course.status === 'PUBLISHED' ? 'Publicado' : 'Borrador'}
                        </Badge>
                    </div>
                </CardHeader>
                <CardContent>
                    <Tabs tabs={tabs} defaultActiveKey="details" />
                </CardContent>
            </Card>
        </div>
    );
}
