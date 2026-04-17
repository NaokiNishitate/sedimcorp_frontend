'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { CourseForm } from '@/components/forms/CourseForm';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ArrowLeft } from 'lucide-react';
import { coursesAPI } from '@/services/api/courses.api';
import { Course, Category } from '@/types';
import toast from 'react-hot-toast';

export default function EditCoursePage() {
    const params = useParams();
    const router = useRouter();
    const [course, setCourse] = useState<Course | null>(null);
    const [categories, setCategories] = useState<Category[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isFetching, setIsFetching] = useState(true);

    useEffect(() => {
        if (params.id) {
            fetchData();
        }
    }, [params.id]);

    const fetchData = async () => {
        try {
            const [courseRes, categoriesRes] = await Promise.all([
                coursesAPI.getCourseBySlug(params.id as string),
                coursesAPI.getCategories(),
            ]);
            setCourse(courseRes);
            setCategories(categoriesRes);
        } catch (error) {
            toast.error('Error al cargar datos');
        } finally {
            setIsFetching(false);
        }
    };

    const handleSubmit = async (data: any) => {
        setIsLoading(true);
        try {
            // Llamada a API para actualizar curso
            await coursesAPI.updateCourse(params.id as string, data);
            toast.success('Curso actualizado exitosamente');
            router.push(`/admin/courses/${params.id}`);
        } catch (error) {
            toast.error('Error al actualizar el curso');
        } finally {
            setIsLoading(false);
        }
    };

    if (isFetching) {
        return (
            <div className="flex justify-center items-center py-12">
                <div className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" />
            </div>
        );
    }

    if (!course) {
        return (
            <div className="text-center py-12">
                <p className="text-gray-500">Curso no encontrado</p>
                <Button variant="outline" onClick={() => router.push('/admin/courses')} className="mt-4">
                    Volver
                </Button>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            <Button
                variant="ghost"
                onClick={() => router.back()}
                leftIcon={<ArrowLeft className="w-4 h-4" />}
            >
                Volver
            </Button>

            <Card>
                <CardHeader>
                    <CardTitle>Editar Curso: {course.title}</CardTitle>
                </CardHeader>
                <CardContent>
                    <CourseForm
                        initialData={course}
                        categories={categories}
                        onSubmit={handleSubmit}
                        isLoading={isLoading}
                    />
                </CardContent>
            </Card>
        </div>
    );
}
