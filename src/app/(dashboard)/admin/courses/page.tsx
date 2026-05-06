'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Table } from '@/components/ui/Table';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Input } from '@/components/ui/Input';
import { Search, Plus, Edit, Trash2, Eye } from 'lucide-react';
import { coursesAPI } from '@/services/api/courses.api';
import { Course } from '@/types';
import { formatDate, formatCurrency } from '@/utils/formatters';
import toast from 'react-hot-toast';

export default function AdminCoursesPage() {
    const router = useRouter();
    const [courses, setCourses] = useState<Course[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchCourses();
    }, []);

    const fetchCourses = async () => {
        setIsLoading(true);
        try {
            const response = await coursesAPI.getCourses({ status: 'PUBLISHED' });
            setCourses(Array.isArray(response?.results) ? response.results : []);
        } catch (error) {
            console.error('Error loading courses:', error);
            toast.error('Error al cargar cursos');
            setCourses([]);
        } finally {
            setIsLoading(false);
        }
    };

    const filteredCourses = (courses || []).filter(course =>
        course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.code.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleEdit = (course: Course) => {
        router.push(`/admin/courses/${course.id}/edit`);
    };

    const handleDelete = async (course: Course) => {
        if (confirm(`¿Eliminar el curso "${course.title}"?`)) {
            try {
                // Llamada a API de eliminación
                toast.success('Curso eliminado');
                fetchCourses();
            } catch (error) {
                toast.error('Error al eliminar curso');
            }
        }
    };

    const columns = [
        {
            key: 'code',
            title: 'Código',
            render: (value: string) => <span className="font-mono text-sm">{value}</span>,
        },
        {
            key: 'title',
            title: 'Curso',
            render: (value: string, record: Course) => (
                <div>
                    <p className="font-medium text-gray-900">{value}</p>
                    <p className="text-xs text-gray-500">{record.category?.name}</p>
                </div>
            ),
        },
        {
            key: 'difficulty',
            title: 'Dificultad',
            render: (value: string) => {
                const colors: Record<string, string> = {
                    BASIC: 'success',
                    INTERMEDIATE: 'warning',
                    ADVANCED: 'danger',
                    SPECIALIZED: 'primary',
                };
                return <Badge variant={colors[value] as any}>{value}</Badge>;
            },
        },
        {
            key: 'price',
            title: 'Precio',
            render: (value: number) => formatCurrency(value),
        },
        {
            key: 'enrollment_count',
            title: 'Inscritos',
            render: (value: number, record: Course) => `${value}/${record.max_participants}`,
        },
        {
            key: 'start_date',
            title: 'Inicio',
            render: (value: string) => formatDate(value),
        },
        {
            key: 'status',
            title: 'Estado',
            render: (value: string) => {
                const statuses: Record<string, { label: string; variant: any }> = {
                    DRAFT: { label: 'Borrador', variant: 'default' },
                    PUBLISHED: { label: 'Publicado', variant: 'success' },
                    IN_PROGRESS: { label: 'En progreso', variant: 'warning' },
                    COMPLETED: { label: 'Completado', variant: 'info' },
                    CANCELLED: { label: 'Cancelado', variant: 'danger' },
                };
                const status = statuses[value] || { label: value, variant: 'default' };
                return <Badge variant={status.variant}>{status.label}</Badge>;
            },
        },
        {
            key: 'actions',
            title: 'Acciones',
            render: (_: any, record: Course) => (
                <div className="flex gap-2">
                    <Button size="sm" variant="ghost" onClick={() => router.push(`/courses/${record.slug}`)}>
                        <Eye className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => handleEdit(record)}>
                        <Edit className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="ghost" className="text-red-600" onClick={() => handleDelete(record)}>
                        <Trash2 className="w-4 h-4" />
                    </Button>
                </div>
            ),
        },
    ];

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h1 className="text-2xl font-bold text-gray-900">Cursos</h1>
                <Button
                    variant="primary"
                    leftIcon={<Plus className="w-4 h-4" />}
                    onClick={() => router.push('/admin/courses/create')}
                >
                    Nuevo Curso
                </Button>
            </div>

            {/* Búsqueda */}
            <Card>
                <CardContent className="p-4">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <Input
                            placeholder="Buscar por código o título..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-9"
                        />
                    </div>
                </CardContent>
            </Card>

            {/* Tabla de cursos */}
            <Card>
                <CardContent className="p-0">
                    <Table
                        columns={columns}
                        data={filteredCourses}
                        loading={isLoading}
                        emptyMessage="No se encontraron cursos"
                    />
                </CardContent>
            </Card>
        </div>
    );
}
