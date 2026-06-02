'use client';

import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Tabs } from '@/components/ui/Tabs';
import { Course, Enrollment } from '@/types';
import { formatDate, formatCurrency } from '@/utils/formatters';
import {
    Calendar, Clock, Users, Star, BookOpen, MapPin, Video,
    Award, Target, CheckCircle, ArrowRight, ShieldCheck,
    Zap,
    Globe
} from 'lucide-react';
import Image from 'next/image';
import { ScheduleDisplay } from './ScheduleDisplay';
import { InstructorCard } from './InstructorCard';
import { EnrollmentButton } from './EnrollmentButton';

interface CourseDetailsProps {
    course: Course;
    isEnrolled?: boolean;
    enrollment?: Enrollment | null;
    onEnroll?: () => void;
    onRate?: (rating: number, feedback: string) => void;
    isLoading?: boolean;
}

const difficultyConfig: Record<string, { label: string; variant: 'success' | 'warning' | 'danger' | 'primary'; className: string }> = {
    BASIC: { label: 'Básico', variant: 'success', className: 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-100 dark:border-emerald-500/20' },
    INTERMEDIATE: { label: 'Intermedio', variant: 'warning', className: 'bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-100 dark:border-amber-500/20' },
    ADVANCED: { label: 'Avanzado', variant: 'danger', className: 'bg-rose-50 dark:bg-rose-500/10 text-rose-700 dark:text-rose-400 border-rose-100 dark:border-rose-500/20' },
    SPECIALIZED: { label: 'Especializado', variant: 'primary', className: 'bg-blue-50 dark:bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-100 dark:border-blue-500/20' },
};

const modalityConfig = {
    ONLINE: { label: 'En línea (Síncrono)', icon: Video, description: 'Clases en vivo vía Zoom/Meet' },
    ONLINE_ASYNC: { label: 'En línea (Asíncrono)', icon: Video, description: 'Contenido grabado, ritmo propio' },
    PRESENTIAL: { label: 'Presencial', icon: MapPin, description: 'Clases en aula física' },
    MIXED: { label: 'Mixto', icon: BookOpen, description: 'Combinación de modalidades' },
};

export const CourseDetails: React.FC<CourseDetailsProps> = ({
    course,
    isEnrolled = false,
    enrollment,
    onEnroll,
    onRate,
    isLoading = false,
}) => {
    const [ratingValue, setRatingValue] = useState(0);
    const [ratingFeedback, setRatingFeedback] = useState('');

    const difficulty = difficultyConfig[course.difficulty] || difficultyConfig.BASIC;
    const modality = modalityConfig[course.modality];
    const ModalityIcon = modality?.icon || BookOpen;
    const currentPrice = course.current_price || course.price;
    const availableSlots = course.max_participants - course.enrollment_count;
    const isEnrollmentOpen = !!(course.is_enrollment_open && availableSlots > 0);

    const tabs = [
        {
            key: 'overview',
            label: 'Descripción',
            content: (
                <div className="space-y-10 p-6 md:p-10">
                    <section className="max-w-4xl">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-2.5 bg-primary-100 dark:bg-primary-500/20 rounded-xl text-primary-600 dark:text-primary-400 transition-colors">
                                <BookOpen className="w-5 h-5" />
                            </div>
                            <h3 className="text-xl font-black text-navy-800 dark:text-white tracking-tight uppercase transition-colors">Sobre el curso</h3>
                        </div>
                        <p className="text-gray-600 dark:text-navy-300 leading-relaxed text-base md:text-lg whitespace-pre-line bg-gray-50/30 dark:bg-navy-800/30 p-8 rounded-3xl border border-gray-100 dark:border-navy-700 transition-all shadow-sm">
                            {course.description}
                        </p>

                        {course.coordinator && (
                            <div className="mt-10 flex items-center gap-5 bg-blue-50/30 dark:bg-blue-500/5 p-6 rounded-[2rem] border border-blue-100/50 dark:border-blue-500/10 transition-all max-w-2xl">
                                <div className="w-16 h-16 rounded-2xl overflow-hidden relative border-4 border-white dark:border-navy-800 shadow-md transition-colors">
                                    <Image
                                        src={course.coordinator.profile_image || 'https://placehold.co/100x100/3b82f6/ffffff?text=Avatar'}
                                        alt={course.coordinator.full_name || 'Coordinador'}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                                <div>
                                    <p className="text-[10px] font-black text-blue-600 dark:text-blue-400 uppercase tracking-widest mb-1">Coordinador Académico</p>
                                    <h4 className="text-xl font-black text-navy-800 dark:text-white tracking-tight transition-colors">
                                        {course.coordinator.full_name || `${course.coordinator.first_name} ${course.coordinator.last_name}`}
                                    </h4>
                                    <p className="text-sm text-navy-500 dark:text-navy-400 font-medium transition-colors">{course.coordinator.email}</p>
                                </div>
                            </div>
                        )}
                    </section>                    
                    <section className="max-w-4xl">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-2.5 bg-amber-100 dark:bg-amber-500/20 rounded-xl text-amber-600 dark:text-amber-400 transition-colors">
                                <Target className="w-5 h-5" />
                            </div>
                            <h3 className="text-xl font-black text-navy-800 dark:text-white tracking-tight uppercase transition-colors">Objetivos del programa</h3>
                        </div>
                        <div className="text-gray-600 dark:text-navy-300 leading-relaxed text-base md:text-lg whitespace-pre-line px-2">
                            {course.objectives}
                        </div>
                    </section>

                    {course.requirements && (
                        <section className="max-w-4xl">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-2.5 bg-rose-100 dark:bg-rose-500/20 rounded-xl text-rose-600 dark:text-rose-400 transition-colors">
                                    <Zap className="w-5 h-5" />
                                </div>
                                <h3 className="text-xl font-black text-navy-800 dark:text-white tracking-tight uppercase transition-colors">Requisitos previos</h3>
                            </div>
                            <p className="text-gray-600 dark:text-navy-300 leading-relaxed text-base md:text-lg whitespace-pre-line bg-gray-50/30 dark:bg-navy-800/30 p-8 rounded-3xl border border-gray-100 dark:border-navy-700 transition-all shadow-sm">
                                {course.requirements}
                            </p>
                        </section>
                    )}
                </div>
            ),
        },
        {
            key: 'modules',
            label: 'Contenido',
            content: (
                <div className="space-y-6 p-6 md:p-10 max-w-5xl">
                    {course.modules?.map((module, index) => (
                        <Card key={module.id} className="border-gray-100 dark:border-navy-800 bg-white dark:bg-navy-900 hover:border-primary-200 dark:hover:border-primary-800 transition-all duration-300 shadow-sm overflow-hidden group rounded-[2rem]">
                            <div className="flex">
                                <div className="w-2 bg-primary-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                <div className="flex-1">
                                    <CardHeader className="pb-4 pt-6 px-8">
                                        <div className="flex justify-between items-center">
                                            <div className="flex items-center gap-5">
                                                <span className="text-4xl font-black text-gray-100 dark:text-navy-800 group-hover:text-primary-100 dark:group-hover:text-primary-900 transition-colors">
                                                    {(index + 1).toString().padStart(2, '0')}
                                                </span>
                                                <CardTitle className="text-xl font-black text-navy-700 dark:text-white tracking-tight">
                                                    {module.title}
                                                </CardTitle>
                                            </div>
                                            <Badge className="bg-primary-50 dark:bg-primary-500/10 text-primary-600 dark:text-primary-400 border-none font-black text-xs px-3 py-1 rounded-lg">
                                                {module.duration_hours} HORAS
                                            </Badge>
                                        </div>
                                    </CardHeader>
                                    <CardContent className="pb-8 px-8">
                                        <p className="text-gray-600 dark:text-navy-300 mb-6 text-sm md:text-base leading-relaxed transition-colors max-w-3xl">{module.description}</p>
                                        {module.objectives && module.objectives.length > 0 && (
                                            <div className="bg-gray-50/50 dark:bg-navy-800/30 p-6 rounded-[2rem] border border-gray-100 dark:border-navy-700 transition-colors">
                                                <p className="font-black text-[10px] text-navy-800 dark:text-white uppercase tracking-[0.2em] mb-4 transition-colors">Competencias a desarrollar</p>
                                                <ul className="grid grid-cols-1 md:grid-cols-2 gap-y-3 gap-x-8">
                                                    {module.objectives.map((obj, i) => (
                                                        <li key={i} className="text-sm text-gray-600 dark:text-navy-400 flex items-start gap-3 transition-colors">
                                                            <div className="w-5 h-5 rounded-full bg-primary-50 dark:bg-primary-900/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                                                                <CheckCircle className="w-3.5 h-3.5 text-primary-500" />
                                                            </div>
                                                            <span className="font-medium">{obj}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        )}
                                    </CardContent>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            ),
        },
        {
            key: 'schedule',
            label: 'Horarios',
            content: (
                <div className="p-6 md:p-10 max-w-4xl">
                    <ScheduleDisplay schedules={course.schedules || []} />
                </div>
            ),
        },
        {
            key: 'instructors',
            label: 'Plana Docente',
            content: (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6 md:p-10">
                    {course.instructors.map((instructor) => (
                        <InstructorCard key={instructor.id} instructor={instructor} />
                    ))}
                </div>
            ),
        },
    ];

    if (isEnrolled && enrollment?.status === 'COMPLETED' && !enrollment?.rating && onRate) {
        tabs.push({
            key: 'rate',
            label: 'Calificar',
            content: (
                <div className="text-center py-16 px-8 bg-gray-50/50 dark:bg-navy-900/50 rounded-[3rem] border border-dashed border-gray-200 dark:border-navy-700 m-6 md:m-10">
                    <h3 className="text-2xl font-black text-navy-800 dark:text-white mb-3 tracking-tight">Tu experiencia es importante</h3>
                    <p className="text-base text-gray-500 dark:text-navy-400 mb-8 max-w-md mx-auto font-medium">Ayúdanos a mejorar calificando este curso y compartiendo tus comentarios.</p>

                    <div className="flex justify-center gap-4 mb-10">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <button
                                key={star}
                                onClick={() => setRatingValue(star)}
                                className="focus:outline-none transform hover:scale-110 transition-transform active:scale-95"
                            >
                                <Star
                                    className={`w-12 h-12 ${star <= ratingValue
                                            ? 'text-amber-400 fill-current'
                                            : 'text-gray-300 dark:text-navy-700'
                                        } transition-colors drop-shadow-sm`}
                                />
                            </button>
                        ))}
                    </div>

                    <div className="max-w-xl mx-auto">
                        <textarea
                            className="w-full p-6 bg-white dark:bg-navy-800 border border-gray-100 dark:border-navy-700 rounded-[2rem] shadow-sm focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 transition-all outline-none text-base text-gray-600 dark:text-white min-h-[150px]"
                            placeholder="Describe qué te pareció el programa..."
                            value={ratingFeedback}
                            onChange={(e) => setRatingFeedback(e.target.value)}
                        />

                        <div className="mt-8 flex justify-center">
                            <Button
                                variant="primary"
                                size="lg"
                                className="px-12 py-7 rounded-full font-black text-sm uppercase tracking-widest shadow-2xl shadow-primary-500/30 active:scale-95"
                                onClick={() => onRate?.(ratingValue, ratingFeedback)}
                                disabled={ratingValue === 0}
                            >
                                Enviar Calificación
                            </Button>
                        </div>
                    </div>
                </div>
            ),
        });
    }

    return (
        <div className="space-y-10">
            {/* Cabecera Ultra-Moderna */}
            <div className="relative rounded-[3rem] overflow-hidden shadow-2xl group min-h-[350px] md:min-h-[480px] flex items-end">
                <Image
                    src={course.cover_image || 'https://placehold.co/1200x600/0f172a/ffffff?text=Curso'}
                    alt={course.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-1000"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/60 to-transparent" />
                
                <div className="relative z-10 p-8 md:p-12 w-full max-w-5xl">
                    <div className="flex flex-wrap gap-3 mb-6">
                        <Badge className="bg-primary-500 text-white border-none px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg">
                            {course.category?.name}
                        </Badge>
                        <Badge className={`${difficulty.className} border px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest`}>
                            {difficulty.label}
                        </Badge>
                        {course.is_featured && (
                            <Badge className="bg-amber-500 text-white border-none px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg flex items-center gap-1.5">
                                <Star className="w-3.5 h-3.5 fill-current" />
                                Destacado
                            </Badge>
                        )}
                    </div>
                    
                    <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-white mb-8 leading-[1.1] tracking-tight max-w-4xl">
                        {course.title}
                    </h1>
                    
                    <div className="flex flex-wrap items-center gap-5 md:gap-10 text-white/90">
                        <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-5 py-2.5 rounded-[1.25rem] border border-white/10">
                            <Clock className="w-5 h-5 text-blue-300" />
                            <span className="font-black text-xs md:text-sm tracking-tight">{course.duration_hours} Horas Lectivas</span>
                        </div>
                        <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-5 py-2.5 rounded-[1.25rem] border border-white/10">
                            <Star className="w-5 h-5 text-amber-400 fill-current" />
                            <span className="font-black text-xs md:text-sm tracking-tight">
                                {course.rating_avg && !isNaN(Number(course.rating_avg)) 
                                    ? Number(course.rating_avg).toFixed(1) 
                                    : 'Nueva'} Calificación
                            </span>
                        </div>
                        <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-5 py-2.5 rounded-[1.25rem] border border-white/10">
                            <ModalityIcon className="w-5 h-5 text-emerald-400" />
                            <span className="font-black text-xs md:text-sm tracking-tight">{modality?.label}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Grid principal */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">
                {/* Contenido principal */}
                <div className="lg:col-span-8">
                    <Tabs tabs={tabs} className="bg-white dark:bg-navy-900 rounded-[3rem] p-2 shadow-xl shadow-gray-200/50 dark:shadow-none border border-gray-100 dark:border-navy-800" />
                </div>

                {/* Sidebar */}
                <div className="lg:col-span-4">
                    <div className="sticky top-28 space-y-8">
                        {/* Tarjeta de inversión Premium */}
                        <Card className="border-none shadow-2xl rounded-[3rem] overflow-hidden bg-white dark:bg-navy-900 border border-gray-100 dark:border-navy-800">
                            <div className="bg-navy-800 dark:bg-navy-950 p-8 md:p-10 text-center text-white relative overflow-hidden">
                                <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary-500 rounded-full blur-3xl opacity-20"></div>
                                <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-blue-500 rounded-full blur-3xl opacity-20"></div>
                                
                                <p className="text-white/60 text-[9px] font-black uppercase tracking-[0.2em] mb-4">Inversión del programa</p>
                                <div className="flex items-center justify-center gap-2">
                                    <span className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter">
                                        {formatCurrency(currentPrice)}
                                    </span>
                                </div>
                                {course.discount_price && (
                                    <div className="mt-3 flex items-center justify-center gap-2">
                                        <span className="text-white/40 line-through font-bold text-base">{formatCurrency(course.price)}</span>
                                        <Badge className="bg-emerald-500/20 text-emerald-400 border-none font-black text-[10px] uppercase tracking-widest px-2 py-0.5">
                                            -{Math.round((1 - course.discount_price / course.price) * 100)}% DCTO
                                        </Badge>
                                    </div>
                                )}
                            </div>

                            <CardContent className="p-8 md:p-10 bg-white dark:bg-navy-900">
                                {isEnrolled ? (
                                    <div className="space-y-4">
                                        <div className="bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-100 dark:border-emerald-500/20 text-emerald-700 dark:text-emerald-400 p-6 rounded-[2.5rem] text-center">
                                            <div className="bg-emerald-100 dark:bg-emerald-500/20 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                                                <ShieldCheck className="w-6 h-6" />
                                            </div>
                                            <p className="font-black text-xs uppercase tracking-[0.15em]">¡Inscrito correctamente!</p>
                                        </div>
                                        {(enrollment?.status === 'COMPLETED' || enrollment?.status === 'CERTIFIED') && (
                                            <Button variant="primary" fullWidth className="h-14 rounded-2xl font-black text-xs shadow-xl shadow-primary-500/30 uppercase tracking-[0.2em]">
                                                Obtener Certificación
                                            </Button>
                                        )}
                                    </div>
                                ) : (
                                    <EnrollmentButton
                                        isEnrollmentOpen={isEnrollmentOpen}
                                        availableSlots={availableSlots}
                                        onEnroll={onEnroll || (() => {})}
                                        isLoading={isLoading}
                                    />
                                )}

                                <div className="mt-10 pt-10 border-t border-gray-100 dark:border-navy-800 space-y-6">
                                    <div className="flex items-center justify-between group">
                                        <div className="flex items-center gap-4">
                                            <div className="p-2.5 bg-gray-50 dark:bg-navy-800 rounded-xl group-hover:bg-primary-50 dark:group-hover:bg-primary-500/20 transition-colors border border-gray-100 dark:border-navy-700">
                                                <Calendar className="w-4 h-4 text-gray-400 dark:text-navy-500 group-hover:text-primary-500" />
                                            </div>
                                            <span className="text-[10px] font-black text-gray-500 dark:text-navy-400 uppercase tracking-widest">Inicio</span>
                                        </div>
                                        <span className="text-sm font-black text-navy-800 dark:text-white transition-colors">{formatDate(course.start_date)}</span>
                                    </div>
                                    <div className="flex items-center justify-between group">
                                        <div className="flex items-center gap-4">
                                            <div className="p-2.5 bg-gray-50 dark:bg-navy-800 rounded-xl group-hover:bg-primary-50 dark:group-hover:bg-primary-500/20 transition-colors border border-gray-100 dark:border-navy-700">
                                                <Globe className="w-4 h-4 text-gray-400 dark:text-navy-500 group-hover:text-primary-500" />
                                            </div>
                                            <span className="text-[10px] font-black text-gray-500 dark:text-navy-400 uppercase tracking-widest">Modalidad</span>
                                        </div>
                                        <span className="text-sm font-black text-navy-800 dark:text-white transition-colors">{modality?.label}</span>
                                    </div>
                                    <div className="flex items-center justify-between group">
                                        <div className="flex items-center gap-4">
                                            <div className="p-2.5 bg-gray-50 dark:bg-navy-800 rounded-xl group-hover:bg-primary-50 dark:group-hover:bg-primary-500/20 transition-colors border border-gray-100 dark:border-navy-700">
                                                <Users className="w-4 h-4 text-gray-400 dark:text-navy-500 group-hover:text-primary-500" />
                                            </div>
                                            <span className="text-[10px] font-black text-gray-500 dark:text-navy-400 uppercase tracking-widest">Cupos</span>
                                        </div>
                                        <span className={`text-sm font-black ${availableSlots < 5 ? 'text-rose-500' : 'text-navy-800 dark:text-white'} transition-colors`}>
                                            {availableSlots} Libres
                                        </span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Certificación Info */}
                        <Card className="bg-gradient-to-br from-primary-600 to-navy-700 dark:from-navy-900 dark:to-black border-none dark:border dark:border-navy-800 shadow-2xl rounded-[3rem] p-10 text-white overflow-hidden relative transition-colors duration-500">
                            <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 dark:bg-primary-500/10 rounded-full blur-3xl"></div>
                            <div className="relative z-10">
                                <div className="bg-white/20 dark:bg-navy-800 w-14 h-14 rounded-[1.5rem] flex items-center justify-center mb-6 backdrop-blur-md border border-white/10 dark:border-navy-700">
                                    <Award className="w-8 h-8 text-white dark:text-primary-400" />
                                </div>
                                <h3 className="text-xl font-black mb-3 tracking-tight dark:text-white transition-colors">Certificación Oficial</h3>
                                <p className="text-white/80 dark:text-gray-400 text-sm leading-relaxed mb-6 font-medium transition-colors">
                                    Al completar satisfactoriamente el programa, recibirás un certificado con respaldo institucional y código QR de validación internacional.
                                </p>
                                <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-blue-200 dark:text-primary-400 py-2 px-4 bg-white/5 dark:bg-navy-800/50 rounded-full border border-white/10 dark:border-navy-700 transition-colors">
                                    <ShieldCheck className="w-4 h-4" />
                                    Validado por SEDIMCORP
                                </div>
                            </div>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
};

CourseDetails.displayName = 'CourseDetails';
