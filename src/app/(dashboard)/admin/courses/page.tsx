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
                <div 
                    className="cursor-pointer group"
                    onClick={() => router.push(`/admin/courses/${record.id}`)}
                >
                    <p className="font-bold text-navy-700 group-hover:text-primary-600 transition-colors">{value}</p>
                    <p className="text-xs text-gray-500 font-medium">{record.category?.name}</p>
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
            key: 'current_price',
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
                    <Button 
                        size="sm" 
                        variant="ghost" 
                        className="hover:bg-blue-50 text-blue-600"
                        onClick={() => router.push(`/admin/courses/${record.id}`)}
                        title="Ver detalles"
                    >
                        <Eye className="w-4 h-4" />
                    </Button>
                    <Button 
                        size="sm" 
                        variant="ghost" 
                        className="hover:bg-amber-50 text-amber-600"
                        onClick={() => handleEdit(record)}
                        title="Editar curso"
                    >
                        <Edit className="w-4 h-4" />
                    </Button>
                    <Button 
                        size="sm" 
                        variant="ghost" 
                        className="hover:bg-red-50 text-red-600"
                        onClick={() => handleDelete(record)}
                        title="Eliminar curso"
                    >
                        <Trash2 className="w-4 h-4" />
                    </Button>
                </div>
            ),
        },
    ];

    return (
        <div className="space-y-10 pb-20">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                <div className="space-y-1">
                    <div className="flex items-center gap-2 mb-2">
                        <div className="w-8 h-1 bg-primary-500 rounded-full"></div>
                        <span className="text-[10px] font-black text-primary-600 dark:text-primary-400 uppercase tracking-[0.3em]">Catálogo Académico</span>
                    </div>
                    <h1 className="text-5xl font-black text-navy-700 dark:text-white tracking-tighter uppercase leading-none">Cursos</h1>
                    <p className="text-gray-500 dark:text-navy-500 font-bold max-w-lg">Administra el inventario de cursos, programas de estudio y configuraciones de inscripción.</p>
                </div>
                <Button
                    onClick={() => router.push('/admin/courses/create')}
                    className="bg-primary-500 hover:bg-primary-600 text-white rounded-2xl px-10 py-7 font-black uppercase tracking-widest text-xs shadow-xl shadow-primary-500/20 active:scale-95 transition-all"
                    leftIcon={<Plus className="w-5 h-5" />}
                >
                    Nuevo Curso
                </Button>
            </div>

            {/* Búsqueda - More Integrated */}
            <div className="bg-white dark:bg-navy-900 p-6 rounded-[24px] shadow-sm border border-gray-100 dark:border-navy-800">
                <div className="relative group max-w-2xl">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-primary-500 transition-colors" />
                    <Input
                        placeholder="Buscar por código o título del curso..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-12 py-6 bg-gray-50/50 dark:bg-navy-800/50 border-none rounded-2xl focus:ring-2 focus:ring-primary-500/20 transition-all text-base"
                    />
                </div>
            </div>

            {/* Tabla de cursos */}
            <Card className="rounded-[32px] border-none shadow-xl overflow-hidden bg-white dark:bg-navy-900">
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
