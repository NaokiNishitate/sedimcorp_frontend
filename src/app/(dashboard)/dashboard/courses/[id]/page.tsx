'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useCourses } from '@/hooks/useCourses';
import { CourseDetails } from '@/components/courses/CourseDetails';
import { Spinner } from '@/components/ui/Spinner';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { ArrowLeft } from 'lucide-react';

export default function CourseDetailPage() {
    const params = useParams();
    const router = useRouter();
    const { fetchCourseBySlug, selectedCourse, isLoading, error } = useCourses({ autoFetch: false });
    const [courseSlug, setCourseSlug] = useState<string>('');

    useEffect(() => {
        if (params.id) {
            setCourseSlug(params.id as string);
            fetchCourseBySlug(params.id as string);
        }
    }, [params.id, fetchCourseBySlug]);

    if (isLoading) {
        return (
            <div className="flex justify-center items-center py-12">
                <Spinner size="lg" />
            </div>
        );
    }

    if (error || !selectedCourse) {
        return (
            <div className="space-y-4">
                <Button
                    variant="ghost"
                    onClick={() => router.back()}
                    leftIcon={<ArrowLeft className="w-4 h-4" />}
                >
                    Volver
                </Button>
                <Alert variant="error">
                    {error || 'Curso no encontrado'}
                </Alert>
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
                Volver a mis cursos
            </Button>

            <CourseDetails
                course={selectedCourse}
                isEnrolled={true}
                onEnroll={() => { }}
            />
        </div>
    );
}
