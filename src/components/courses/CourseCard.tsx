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

                        <h3 className="text-2xl font-bold text-[#2c3c5f] mb-2">{course.title}</h3>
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
                                <span className="text-3xl font-bold text-[#4375b9]">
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
                                    className={isEnrollmentOpen ? 'bg-[#4375b9] hover:bg-[#2c3c5f] border-none px-6' : ''}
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
        <Card variant="elevated" className="hover:shadow-2xl transition-all duration-500 h-full flex flex-col border-gray-100 hover:border-[#4375b9] group transform hover:-translate-y-1">
            {/* Imagen */}
            <div className="relative h-56 overflow-hidden">
                <Image
                    src={course.cover_image || '/images/course-placeholder.jpg'}
                    alt={course.title}
                    fill
                    className="object-cover rounded-t-lg group-hover:scale-110 transition-transform duration-500"
                />
                {course.is_featured && (
                    <Badge variant="warning" className="absolute top-4 right-4 shadow-lg">
                        Destacado
                    </Badge>
                )}
            </div>

            <CardHeader className="pb-2">
                <div className="flex items-center gap-2 mb-3">
                    <Badge variant={difficulty.variant} className="rounded-md font-bold uppercase text-[10px]">
                        {difficulty.label}
                    </Badge>
                    <div className="flex items-center text-xs font-semibold text-[#4375b9]">
                        <ModalityIcon className="w-3.5 h-3.5 mr-1.5" />
                        {modalityConfig[course.modality]?.label}
                    </div>
                </div>
                <Link href={`/courses/${course.slug}`}>
                    <CardTitle className="text-xl font-bold text-[#2c3c5f] group-hover:text-[#4375b9] transition-colors line-clamp-2 leading-tight mb-2">
                        {course.title}
                    </CardTitle>
                </Link>
            </CardHeader>

            <CardContent className="flex-1 pb-4">
                <p className="text-gray-600 text-sm mb-4 line-clamp-2 leading-relaxed">{course.short_description}</p>
                <div className="grid grid-cols-2 gap-y-3 gap-x-2">
                    <div className="flex items-center gap-2 text-xs text-gray-500 font-medium">
                        <div className="p-1.5 bg-gray-50 rounded-lg"><Calendar className="w-3.5 h-3.5" /></div>
                        <span>{formatDate(course.start_date)}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-500 font-medium">
                        <div className="p-1.5 bg-gray-50 rounded-lg"><Clock className="w-3.5 h-3.5" /></div>
                        <span>{course.duration_hours}h</span>
                    </div>
                </div>
            </CardContent>

            <CardFooter className="flex justify-between items-center pt-4 border-t border-gray-50">
                <div>
                    <div className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-0.5">Precio</div>
                    <span className="text-2xl font-black text-[#4375b9]">
                        {formatCurrency(currentPrice)}
                    </span>
                </div>
                {showEnrollButton && (
                    <Link href={`/courses/${course.slug}`}>
                        <Button 
                            size="sm" 
                            variant="outline" 
                            className="border-2 border-[#2c3c5f] text-[#2c3c5f] hover:bg-[#2c3c5f] hover:text-white rounded-xl font-bold px-5"
                        >
                            Ver Más
                        </Button>
                    </Link>
                )}
            </CardFooter>
        </Card>
    );
};

CourseCard.displayName = 'CourseCard';
