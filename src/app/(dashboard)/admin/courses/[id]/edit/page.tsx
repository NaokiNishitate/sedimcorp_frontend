'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { CourseForm } from '@/components/forms/CourseForm';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ArrowLeft } from 'lucide-react';
import { coursesAPI } from '@/services/api/courses.api';
import { usersAPI } from '@/services/api/users.api';
import { certificatesAPI } from '@/services/api/certificates.api';
import { Course, Category, CertificateTemplate, User } from '@/types';
import toast from 'react-hot-toast';

export default function EditCoursePage() {
    const params = useParams() as { id: string };
    const router = useRouter();
    const [course, setCourse] = useState<Course | null>(null);
    const [categories, setCategories] = useState<Category[]>([]);
    const [coordinators, setCoordinators] = useState<User[]>([]);
    const [instructors, setInstructors] = useState<User[]>([]);
    const [templates, setTemplates] = useState<CertificateTemplate[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isFetching, setIsFetching] = useState(true);

    useEffect(() => {
        if (params.id) {
            fetchData();
        }
    }, [params.id]);

    const fetchData = async () => {
        try {
            console.log('Fetching data for course edit:', params.id);
            const [courseRes, categoriesRes, usersRes, templatesRes] = await Promise.all([
                coursesAPI.getCourse(params.id),
                coursesAPI.getCategories(),
                usersAPI.getUsers(),
                certificatesAPI.getTemplates()
            ]);
            
            console.log('Course data:', courseRes);
            console.log('Users list received:', usersRes);
            
            setCourse(courseRes);
            setCategories(Array.isArray(categoriesRes) ? categoriesRes : []);
            
            // Manejar posible respuesta paginada o lista directa
            const usersList = Array.isArray(usersRes) 
                ? usersRes 
                : (usersRes && (usersRes as any).results && Array.isArray((usersRes as any).results))
                    ? (usersRes as any).results
                    : [];
            
            console.log('Filtered users list:', usersList);
            
            setCoordinators(usersList.filter((u: any) => u.user_type === 'ADMIN' || u.user_type === 'STAFF'));
            setInstructors(usersList.filter((u: any) => u.user_type === 'INSTRUCTOR'));
            
            setTemplates(Array.isArray(templatesRes) ? templatesRes : []);
        } catch (error) {
            console.error('Error fetching data:', error);
            toast.error('Error al cargar datos');
        } finally {
            setIsFetching(false);
        }
    };

    const handleSubmit = async (data: any) => {
        setIsLoading(true);
        try {
            console.log('Updating course with data:', data);
            await coursesAPI.updateCourse(params.id, data);
            toast.success('Curso actualizado exitosamente');
            // Redirigir usando el ID si está disponible en la respuesta, o params.id
            router.push(`/admin/courses/${params.id}`);
        } catch (error: any) {
            console.error('Error updating course:', error);
            const errorMessage = error.response?.data 
                ? typeof error.response.data === 'object'
                    ? JSON.stringify(error.response.data)
                    : error.response.data
                : 'Error al actualizar el curso';
            toast.error(errorMessage, { duration: 5000 });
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
                <p className="text-gray-500 dark:text-navy-400 mb-4 transition-colors">Curso no encontrado</p>
                <Button variant="outline" onClick={() => router.push('/admin/courses')} className="dark:border-navy-700 dark:hover:bg-navy-800 transition-colors">
                    Volver a la lista
                </Button>
            </div>
        );
    }

    return (
        <div className="space-y-6 animate-fade-in">
            <Button
                variant="ghost"
                onClick={() => router.back()}
                leftIcon={<ArrowLeft className="w-4 h-4" />}
                className="dark:text-navy-400 dark:hover:text-white transition-colors"
            >
                Volver
            </Button>

            <Card className="border-none shadow-xl shadow-navy-900/5 dark:shadow-black/20 rounded-3xl overflow-hidden">
                <CardHeader className="bg-navy-50/50 dark:bg-navy-800/50 p-8 border-b border-gray-100 dark:border-navy-700 transition-colors">
                    <CardTitle className="text-2xl font-black text-navy-800 dark:text-white transition-colors">
                        Editar Programa: <span className="text-primary-500">{course.title}</span>
                    </CardTitle>
                    <p className="text-sm text-navy-500 dark:text-navy-400 font-medium mt-1">Actualiza la información, horarios y módulos del curso.</p>
                </CardHeader>
                <CardContent className="p-8">
                    <CourseForm
                        initialData={course}
                        categories={categories}
                        coordinators={coordinators}
                        instructors={instructors}
                        templates={templates}
                        onSubmit={handleSubmit}
                        onRefreshData={fetchData}
                        isLoading={isLoading}
                    />
                </CardContent>
            </Card>
        </div>
    );
}
