'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { CourseForm } from '@/components/forms/CourseForm';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ArrowLeft } from 'lucide-react';
import { coursesAPI } from '@/services/api/courses.api';
import { usersAPI } from '@/services/api/users.api';
import { certificatesAPI } from '@/services/api/certificates.api';
import { Category, CertificateTemplate } from '@/types';
import { User } from '@/types/auth.types';
import toast from 'react-hot-toast';

export default function CreateCoursePage() {
    const router = useRouter();
    const [categories, setCategories] = useState<Category[]>([]);
    const [coordinators, setCoordinators] = useState<User[]>([]);
    const [instructors, setInstructors] = useState<User[]>([]);
    const [templates, setTemplates] = useState<CertificateTemplate[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [submitError, setSubmitError] = useState<string | null>(null);

    useEffect(() => {
        fetchFormData();
    }, []);

    const fetchFormData = async () => {
        try {
            const [cats, users, temps] = await Promise.all([
                coursesAPI.getCategories(),
                usersAPI.getUsers(),
                certificatesAPI.getTemplates()
            ]);
            
            setCategories(Array.isArray(cats) ? cats : []);
            
            const usersList = Array.isArray(users) ? users : [];
            setCoordinators(usersList.filter(u => u.user_type === 'ADMIN' || u.user_type === 'STAFF'));
            setInstructors(usersList.filter(u => u.user_type === 'INSTRUCTOR'));
            
            setTemplates(Array.isArray(temps) ? temps : []);
        } catch (error) {
            console.error('Error fetching form data:', error);
            toast.error('Error al cargar datos del formulario');
        }
    };

    const handleSubmit = async (data: any) => {
        setIsLoading(true);
        setSubmitError(null);
        try {
            await coursesAPI.createCourse(data);
            toast.success('Curso creado exitosamente');
            router.push('/admin/courses');
        } catch (error: any) {
            console.error('Error creating course:', error);
            const message = error.response?.data ? JSON.stringify(error.response.data) : 'Error al crear el curso';
            setSubmitError(message);
            toast.error('Error al crear el curso. Revise los campos.');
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
                        coordinators={coordinators}
                        instructors={instructors}
                        templates={templates}
                        onSubmit={handleSubmit}
                        isLoading={isLoading}
                        error={submitError}
                    />
                </CardContent>
            </Card>
        </div>
    );
}
