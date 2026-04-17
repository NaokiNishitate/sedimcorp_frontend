'use client';

import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Course } from '@/types';
import { formatDate, formatCurrency } from '@/utils/formatters';
import { Calendar, Clock, Users, Star, BookOpen, MapPin, Video, Award } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

interface CourseCardProps {
    course: Course;
    variant?: 'grid' | 'list';
    showEnrollButton?: boolean;
    onEnroll?: (courseId: string) => void;
}

const difficultyConfig = {
    BASIC: { label: 'Básico', variant: 'success' as const },
    INTERMEDIATE: { label: 'Intermedio', variant: 'warning' as const },
    ADVANCED: { label: 'Avanzado', variant: 'danger' as const },
    SPECIALIZED: { label: 'Especializado', variant: 'primary' as const },
};

const modalityConfig = {
    ONLINE: { label: 'En línea', icon: Video },
    ONLINE_ASYNC: { label: 'En línea (Asíncrono)', icon: Video },
    PRESENTIAL: { label: 'Presencial', icon: MapPin },
    MIXED: { label: 'Mixto', icon: BookOpen },
};

export const CourseCard: React.FC<CourseCardProps> = ({
    course,
    variant = 'grid',
    showEnrollButton = true,
    onEnroll,
}) => {
    const difficulty = difficultyConfig[course.difficulty] || difficultyConfig.BASIC;
    const ModalityIcon = modalityConfig[course.modality]?.icon || BookOpen;
    const currentPrice = course.current_price || course.price;
    const availableSlots = course.max_participants - course.enrollment_count;
    const isEnrollmentOpen = course.is_enrollment_open && availableSlots > 0;

    if (variant === 'list') {
        return (
            <Card variant="elevated" className="hover:shadow-xl transition-shadow">
                <div className="flex flex-col md:flex-row">
                    {/* Imagen */}
                    <div className="md:w-48 h-48 relative">
                        <Image
                            src={course.cover_image || '/images/course-placeholder.jpg'}
                            alt={course.title}
                            fill
                            className="object-cover rounded-t-lg md:rounded-l-lg md:rounded-tr-none"
                        />
                    </div>

                    {/* Contenido */}
                    <div className="flex-1 p-6">
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                            <Badge variant={difficulty.variant} size="sm">
                                {difficulty.label}
                            </Badge>
                            <Badge variant="info" size="sm" dot>
                                {modalityConfig[course.modality]?.label}
                            </Badge>
                            {course.is_featured && (
                                <Badge variant="warning" size="sm" dot>
                                    Destacado
                                </Badge>
                            )}
                        </div>

                        <h3 className="text-xl font-bold text-gray-900 mb-2">{course.title}</h3>
                        <p className="text-gray-600 mb-4 line-clamp-2">{course.short_description}</p>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                            <div className="flex items-center gap-2 text-sm text-gray-500">
                                <Calendar className="w-4 h-4" />
                                <span>{formatDate(course.start_date)}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-gray-500">
                                <Clock className="w-4 h-4" />
                                <span>{course.duration_hours} horas</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-gray-500">
                                <Users className="w-4 h-4" />
                                <span>{availableSlots} cupos</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm">
                                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                                <span className="font-medium">{course.rating_avg?.toFixed(1) || 'Nuevo'}</span>
                            </div>
                        </div>

                        <div className="flex justify-between items-center">
                            <div>
                                <span className="text-2xl font-bold text-primary-600">
                                    {formatCurrency(currentPrice)}
                                </span>
                                {course.discount_price && (
                                    <span className="ml-2 text-sm text-gray-400 line-through">
                                        {formatCurrency(course.price)}
                                    </span>
                                )}
                            </div>
                            {showEnrollButton && (
                                <Button
                                    variant={isEnrollmentOpen ? 'primary' : 'outline'}
                                    size="sm"
                                    onClick={() => onEnroll?.(course.id)}
                                    disabled={!isEnrollmentOpen}
                                >
                                    {isEnrollmentOpen ? 'Inscribirse' : 'Inscripciones cerradas'}
                                </Button>
                            )}
                        </div>
                    </div>
                </div>
            </Card>
        );
    }

    return (
        <Card variant="elevated" className="hover:shadow-xl transition-all duration-300 h-full flex flex-col">
            {/* Imagen */}
            <div className="relative h-48">
                <Image
                    src={course.cover_image || '/images/course-placeholder.jpg'}
                    alt={course.title}
                    fill
                    className="object-cover rounded-t-lg"
                />
                {course.is_featured && (
                    <Badge variant="warning" className="absolute top-2 right-2">
                        Destacado
                    </Badge>
                )}
            </div>

            <CardHeader>
                <div className="flex items-center gap-2 mb-2">
                    <Badge variant={difficulty.variant} size="sm">
                        {difficulty.label}
                    </Badge>
                    <Badge variant="info" size="sm" dot>
                        <ModalityIcon className="w-3 h-3 mr-1" />
                        {modalityConfig[course.modality]?.label}
                    </Badge>
                </div>
                <Link href={`/courses/${course.slug}`}>
                    <CardTitle className="text-lg hover:text-primary-600 transition-colors line-clamp-2">
                        {course.title}
                    </CardTitle>
                </Link>
                <CardDescription className="line-clamp-2">{course.short_description}</CardDescription>
            </CardHeader>

            <CardContent className="flex-1">
                <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Calendar className="w-4 h-4" />
                        <span>{formatDate(course.start_date)}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Clock className="w-4 h-4" />
                        <span>{course.duration_hours} horas</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Users className="w-4 h-4" />
                        <span>{availableSlots} cupos disponibles</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span className="font-medium">{course.rating_avg?.toFixed(1) || 'Nuevo'}</span>
                        {course.rating_count > 0 && (
                            <span className="text-gray-400">({course.rating_count})</span>
                        )}
                    </div>
                </div>
            </CardContent>

            <CardFooter className="flex justify-between items-center">
                <div>
                    <span className="text-xl font-bold text-primary-600">
                        {formatCurrency(currentPrice)}
                    </span>
                    {course.discount_price && (
                        <span className="ml-2 text-sm text-gray-400 line-through">
                            {formatCurrency(course.price)}
                        </span>
                    )}
                </div>
                {showEnrollButton && (
                    <Link href={`/courses/${course.slug}`}>
                        <Button size="sm" variant="outline">
                            Ver detalles
                        </Button>
                    </Link>
                )}
            </CardFooter>
        </Card>
    );
};

CourseCard.displayName = 'CourseCard';
