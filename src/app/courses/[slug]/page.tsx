'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { CourseDetails } from '@/components/courses/CourseDetails';
import { Spinner } from '@/components/ui/Spinner';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { ArrowLeft } from 'lucide-react';
import { coursesAPI } from '@/services/api/courses.api';
import { useAuth } from '@/hooks/useAuth';
import { Course, Enrollment } from '@/types';
import toast from 'react-hot-toast';

export default function CourseDetailPage() {
    const params = useParams();
    const router = useRouter();
    const { user, isAuthenticated } = useAuth();
    const [course, setCourse] = useState<Course | null>(null);
    const [enrollment, setEnrollment] = useState<Enrollment | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isEnrolling, setIsEnrolling] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (params.slug) {
            fetchCourse();
        }
    }, [params.slug]);

    const fetchCourse = async () => {
        setIsLoading(true);
        try {
            const response = await coursesAPI.getCourseBySlug(params.slug as string);
            setCourse(response);

            // Verificar si el usuario está inscrito
            if (isAuthenticated && user) {
                const enrollments = await coursesAPI.getMyEnrollments();
                const existingEnrollment = enrollments.find(
                    (e: any) => e.course.id === response.id
                );
                setEnrollment(existingEnrollment || null);
            }
        } catch (error) {
            setError('Curso no encontrado');
        } finally {
            setIsLoading(false);
        }
    };

    const handleEnroll = async () => {
        if (!isAuthenticated) {
            toast.error('Debes iniciar sesión para inscribirte');
            router.push('/login');
            return;
        }

        setIsEnrolling(true);
        try {
            await coursesAPI.enrollInCourse(params.slug as string);
            toast.success('Inscripción exitosa');
            fetchCourse(); // Recargar datos
        } catch (error: any) {
            toast.error(error.response?.data?.error || 'Error al inscribirse');
        } finally {
            setIsEnrolling(false);
        }
    };

    const handleRate = async (rating: number, feedback: string) => {
        try {
            await coursesAPI.rateCourse(params.slug as string, rating, feedback);
            toast.success('Gracias por tu calificación');
            fetchCourse();
        } catch (error) {
            toast.error('Error al calificar');
        }
    };

    if (isLoading) {
        return (
            <>
                <Navbar />
                <div className="min-h-screen flex items-center justify-center">
                    <Spinner size="lg" />
                </div>
                <Footer />
            </>
        );
    }

    if (error || !course) {
        return (
            <>
                <Navbar />
                <div className="min-h-screen container-custom py-12">
                    <Button
                        variant="ghost"
                        onClick={() => router.back()}
                        leftIcon={<ArrowLeft className="w-4 h-4" />}
                    >
                        Volver
                    </Button>
                    <Alert variant="error" className="mt-4">
                        {error || 'Curso no encontrado'}
                    </Alert>
                </div>
                <Footer />
            </>
        );
    }

    return (
        <>
            <Navbar />
            <main className="min-h-screen bg-gray-50">
                <div className="container-custom py-8">
                    <Button
                        variant="ghost"
                        onClick={() => router.back()}
                        leftIcon={<ArrowLeft className="w-4 h-4" />}
                        className="mb-6"
                    >
                        Volver a cursos
                    </Button>

                    <CourseDetails
                        course={course}
                        isEnrolled={!!enrollment}
                        enrollment={enrollment}
                        onEnroll={handleEnroll}
                        onRate={handleRate}
                        isLoading={isEnrolling}
                    />
                </div>
            </main>
            <Footer />
        </>
    );
}
