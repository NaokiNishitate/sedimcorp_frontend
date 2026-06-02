'use client';

import React from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Course } from '@/types';
import { formatDate, formatCurrency } from '@/utils/formatters';
import { Calendar, Clock, Users, Star, BookOpen, MapPin, Video, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

interface CourseCardProps {
    course: Course;
    variant?: 'grid' | 'list';
    showEnrollButton?: boolean;
    onEnroll?: (courseId: string) => void;
}

const difficultyConfig = {
    BASIC: { label: 'Básico', variant: 'success' as const, className: 'bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-400 border-emerald-100 dark:border-emerald-900/50' },
    INTERMEDIATE: { label: 'Intermedio', variant: 'warning' as const, className: 'bg-amber-50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-400 border-amber-100 dark:border-amber-900/50' },
    ADVANCED: { label: 'Avanzado', variant: 'danger' as const, className: 'bg-rose-50 dark:bg-rose-950/30 text-rose-700 dark:text-rose-400 border-rose-100 dark:border-rose-900/50' },
    SPECIALIZED: { label: 'Especializado', variant: 'primary' as const, className: 'bg-blue-50 dark:bg-blue-950/30 text-blue-700 dark:text-blue-400 border-blue-100 dark:border-blue-900/50' },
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

    // Helper to get image src with fallback
    const imageSrc = course.cover_image || 'https://placehold.co/600x400/0f172a/ffffff?text=Curso';

    if (variant === 'list') {
        return (
            <Card variant="elevated" className="hover:shadow-xl transition-all duration-300 border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 overflow-hidden group">
                <div className="flex flex-col md:flex-row">
                    {/* Imagen */}
                    <div className="md:w-64 h-56 md:h-auto relative overflow-hidden">
                        <Image
                            src={imageSrc}
                            alt={course.title}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                            <span className="text-white text-xs font-bold uppercase tracking-widest">Ver detalles</span>
                        </div>
                    </div>

                    {/* Contenido */}
                    <div className="flex-1 p-6 md:p-8">
                        <div className="flex flex-wrap items-center gap-3 mb-4">
                            <Badge variant={difficulty.variant} className={`rounded-full px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider ${difficulty.className}`}>
                                {difficulty.label}
                            </Badge>
                            <span className="flex items-center text-xs font-semibold text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-full border border-transparent dark:border-gray-700">
                                <ModalityIcon className="w-3.5 h-3.5 mr-1.5 text-primary-500 dark:text-blue-400" />
                                {modalityConfig[course.modality]?.label}
                            </span>
                        </div>

                        <Link href={`/courses/${course.slug}`}>
                            <h3 className="text-2xl font-extrabold text-navy-700 dark:text-white mb-3 group-hover:text-primary-500 dark:group-hover:text-blue-400 transition-colors line-clamp-1">
                                {course.title}
                            </h3>
                        </Link>
                        <p className="text-gray-600 dark:text-gray-400 mb-6 line-clamp-2 leading-relaxed">{course.short_description}</p>

                        <div className="flex flex-wrap items-center gap-6 mb-8 text-sm font-medium text-gray-500 dark:text-gray-400">
                            <div className="flex items-center gap-2">
                                <Calendar className="w-4 h-4 text-primary-400 dark:text-blue-400" />
                                <span>{formatDate(course.start_date)}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Clock className="w-4 h-4 text-primary-400 dark:text-blue-400" />
                                <span>{course.duration_hours} horas</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Users className="w-4 h-4 text-primary-400 dark:text-blue-400" />
                                <span className={availableSlots < 5 ? 'text-rose-500 dark:text-rose-400 font-bold' : ''}>
                                    {availableSlots} cupos
                                </span>
                            </div>
                        </div>

                        <div className="flex justify-between items-center pt-6 border-t border-gray-100 dark:border-gray-800">
                            <div className="flex flex-col">
                                <span className="text-3xl font-black text-navy-800 dark:text-white tracking-tight">
                                    {formatCurrency(currentPrice)}
                                </span>
                                {course.discount_price && (
                                    <span className="text-sm text-gray-400 dark:text-gray-500 line-through font-medium">
                                        {formatCurrency(course.price)}
                                    </span>
                                )}
                            </div>
                            <div className="flex items-center gap-3">
                                <Link href={`/courses/${course.slug}`}>
                                    <Button variant="outline" className="rounded-full border-navy-700 dark:border-gray-600 text-navy-700 dark:text-gray-300 hover:bg-navy-700 dark:hover:bg-gray-800 hover:text-white dark:hover:text-white px-6 font-bold">
                                        Detalles
                                    </Button>
                                </Link>
                                {showEnrollButton && (
                                    <Button
                                        variant="primary"
                                        className="rounded-full bg-primary-500 hover:bg-primary-600 shadow-lg shadow-primary-500/30 px-8 font-bold"
                                        onClick={() => onEnroll?.(course.id)}
                                        disabled={!isEnrollmentOpen}
                                    >
                                        {isEnrollmentOpen ? 'Inscribirse' : 'Cerrado'}
                                    </Button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </Card>
        );
    }

    return (
        <Card variant="elevated" className="hover:shadow-2xl transition-all duration-500 h-full flex flex-col border-gray-100 dark:border-gray-800 hover:border-primary-100 dark:hover:border-blue-900/50 group transform hover:-translate-y-2 overflow-hidden bg-white dark:bg-gray-900 transition-colors duration-300">
            {/* Imagen */}
            <div className="relative h-52 overflow-hidden">
                <Image
                    src={imageSrc}
                    alt={course.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity"></div>
                
                {course.is_featured && (
                    <div className="absolute top-4 left-4">
                        <Badge className="bg-amber-500 text-white border-none shadow-lg px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                            <Star className="w-3 h-3 fill-current" />
                            Destacado
                        </Badge>
                    </div>
                )}

                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center text-white">
                    <div className="flex items-center text-[10px] font-bold uppercase tracking-widest bg-white/20 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                        <ModalityIcon className="w-3 h-3 mr-1.5 text-blue-300" />
                        {modalityConfig[course.modality]?.label}
                    </div>
                    <div className="flex items-center gap-1 bg-black/30 backdrop-blur-md px-2 py-1 rounded-lg">
                        <Star className="w-3 h-3 text-amber-400 fill-current" />
                        <span className="text-[10px] font-bold">
                            {course.rating_avg && !isNaN(Number(course.rating_avg)) 
                                ? Number(course.rating_avg).toFixed(1) 
                                : 'Nuevo'}
                        </span>
                    </div>
                </div>
            </div>

            <CardHeader className="pb-3 pt-6 px-6">
                <Badge variant={difficulty.variant} className={`w-fit mb-3 rounded-md px-2 py-0.5 text-[9px] font-black uppercase tracking-widest ${difficulty.className}`}>
                    {difficulty.label}
                </Badge>
                <Link href={`/courses/${course.slug}`}>
                    <CardTitle className="text-xl font-extrabold text-navy-700 dark:text-white group-hover:text-primary-500 dark:group-hover:text-blue-400 transition-colors line-clamp-2 leading-tight min-h-[3.5rem]">
                        {course.title}
                    </CardTitle>
                </Link>
            </CardHeader>

            <CardContent className="flex-1 pb-6 px-6">
                <p className="text-gray-500 dark:text-gray-400 text-sm mb-6 line-clamp-2 leading-relaxed font-medium">{course.short_description}</p>
                <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-2xl border border-gray-100/50 dark:border-gray-700">
                    <div className="flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5 text-primary-500 dark:text-blue-400" />
                        <span className="text-[11px] font-bold text-navy-600 dark:text-gray-300">{formatDate(course.start_date)}</span>
                    </div>
                    <div className="w-px h-4 bg-gray-200 dark:bg-gray-700"></div>
                    <div className="flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5 text-primary-500 dark:text-blue-400" />
                        <span className="text-[11px] font-bold text-navy-600 dark:text-gray-300">{course.duration_hours}h</span>
                    </div>
                </div>
            </CardContent>

            <CardFooter className="flex flex-col pt-4 pb-6 px-6 border-t border-gray-50 dark:border-gray-800 bg-gray-50/30 dark:bg-gray-800/30">
                <div className="flex items-center justify-between w-full mb-4">
                    <div>
                        <div className="text-[9px] text-gray-400 dark:text-gray-500 font-black uppercase tracking-widest mb-0.5">Inversión</div>
                        <div className="flex items-baseline gap-1">
                            <span className="text-2xl font-black text-navy-800 dark:text-white">
                                {formatCurrency(currentPrice)}
                            </span>
                            {course.discount_price && (
                                <span className="text-xs text-gray-400 dark:text-gray-500 line-through font-bold">
                                    {formatCurrency(course.price)}
                                </span>
                            )}
                        </div>
                    </div>
                    <div className="flex flex-col items-end">
                        <div className="text-[9px] text-gray-400 dark:text-gray-500 font-black uppercase tracking-widest mb-0.5">Vacantes</div>
                        <span className={`text-xs font-bold ${availableSlots < 5 ? 'text-rose-500 dark:text-rose-400' : 'text-navy-600 dark:text-gray-300'}`}>
                            {availableSlots} disponibles
                        </span>
                    </div>
                </div>
                
                <div className="grid grid-cols-2 gap-3 w-full">
                    <Link href={`/courses/${course.slug}`} className="w-full">
                        <Button 
                            variant="outline" 
                            fullWidth
                            className="border-2 border-navy-700 dark:border-gray-600 text-navy-700 dark:text-gray-300 hover:bg-navy-700 dark:hover:bg-gray-700 hover:text-white dark:hover:text-white rounded-xl font-extrabold text-xs h-11 transition-all"
                        >
                            Ver Detalles
                        </Button>
                    </Link>
                    {showEnrollButton && (
                        <Button 
                            fullWidth
                            className="bg-primary-500 hover:bg-primary-600 text-white rounded-xl font-extrabold text-xs h-11 shadow-lg shadow-primary-500/20 transition-all group/btn"
                            onClick={() => onEnroll?.(course.id)}
                            disabled={!isEnrollmentOpen}
                            rightIcon={<ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />}
                        >
                            {isEnrollmentOpen ? 'Inscribirme' : 'Cerrado'}
                        </Button>
                    )}
                </div>
            </CardFooter>
        </Card>
    );
};

CourseCard.displayName = 'CourseCard';
