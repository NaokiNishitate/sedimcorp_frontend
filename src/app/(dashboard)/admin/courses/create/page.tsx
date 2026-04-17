'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { CourseForm } from '@/components/forms/CourseForm';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ArrowLeft } from 'lucide-react';
import { coursesAPI } from '@/services/api/courses.api';
import { Category } from '@/types';
import toast from 'react-hot-toast';

export default function CreateCoursePage() {
    const router = useRouter();
    const [categories, setCategories] = useState<Category[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        try {
            const response = await coursesAPI.getCategories();
            setCategories(response);
        } catch (error) {
            toast.error('Error al cargar categorías');
        }
    };

    const handleSubmit = async (data: any) => {
        setIsLoading(true);
        try {
            // Llamada a API para crear curso
            await coursesAPI.createCourse(data);
            toast.success('Curso creado exitosamente');
            router.push('/admin/courses');
        } catch (error) {
            toast.error('Error al crear el curso');
        } finally {
            setIsLoading(false);
        }
    };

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
                    <CardTitle>Crear Nuevo Curso</CardTitle>
                </CardHeader>
                <CardContent>
                    <CourseForm
                        categories={categories}
                        onSubmit={handleSubmit}
                        isLoading={isLoading}
                    />
                </CardContent>
            </Card>
        </div>
    );
}
