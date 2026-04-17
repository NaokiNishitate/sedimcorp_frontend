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
    Award, Target, ClipboardList, CheckCircle, CreditCard,
    UserCheck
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

const difficultyConfig: Record<string, { label: string; variant: 'success' | 'warning' | 'danger' | 'primary'; icon: any }> = {
    BASIC: { label: 'Básico', variant: 'success', icon: BookOpen },
    INTERMEDIATE: { label: 'Intermedio', variant: 'warning', icon: BookOpen },
    ADVANCED: { label: 'Avanzado', variant: 'danger', icon: Award },
    SPECIALIZED: { label: 'Especializado', variant: 'primary', icon: Target },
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
    const [showRatingForm, setShowRatingForm] = useState(false);

    const DifficultyIcon = difficultyConfig[course.difficulty]?.icon || BookOpen;
    const ModalityIcon = modalityConfig[course.modality]?.icon || BookOpen;
    const modality = modalityConfig[course.modality];
    const currentPrice = course.current_price || course.price;
    const availableSlots = course.max_participants - course.enrollment_count;
    const isEnrollmentOpen = !!(course.is_enrollment_open && availableSlots > 0);

    const tabs = [
        {
            key: 'overview',
            label: 'Descripción',
            content: (
                <div className="space-y-6">
                    <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">Sobre el curso</h3>
                        <p className="text-gray-700 whitespace-pre-line">{course.description}</p>
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">Objetivos</h3>
                        <p className="text-gray-700 whitespace-pre-line">{course.objectives}</p>
                    </div>
                    {course.requirements && (
                        <div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">Requisitos</h3>
                            <p className="text-gray-700 whitespace-pre-line">{course.requirements}</p>
                        </div>
                    )}
                    {course.target_audience && (
                        <div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">Dirigido a</h3>
                            <p className="text-gray-700 whitespace-pre-line">{course.target_audience}</p>
                        </div>
                    )}
                </div>
            ),
        },
        {
            key: 'modules',
            label: 'Módulos',
            content: (
                <div className="space-y-4">
                    {course.modules?.map((module, index) => (
                        <Card key={module.id} variant="bordered">
                            <CardHeader>
                                <div className="flex justify-between items-start">
                                    <div>
                                        <CardTitle className="text-lg">
                                            Módulo {index + 1}: {module.title}
                                        </CardTitle>
                                    </div>
                                    <Badge variant="info">{module.duration_hours} horas</Badge>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <p className="text-gray-600 mb-3">{module.description}</p>
                                {module.objectives && module.objectives.length > 0 && (
                                    <div>
                                        <p className="font-medium text-gray-700 mb-2">Objetivos:</p>
                                        <ul className="list-disc list-inside space-y-1">
                                            {module.objectives.map((obj, i) => (
                                                <li key={i} className="text-sm text-gray-600">{obj}</li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    ))}
                </div>
            ),
        },
        {
            key: 'schedule',
            label: 'Horarios',
            content: (
                <ScheduleDisplay schedules={course.schedules || []} />
            ),
        },
        {
            key: 'instructors',
            label: 'Instructores',
            content: (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {course.instructors.map((instructor) => (
                        <InstructorCard key={instructor.id} instructor={instructor} />
                    ))}
                </div>
            ),
        },
    ];

    // Añadir tab de calificación si está inscrito y completado
    if (isEnrolled && enrollment?.status === 'COMPLETED' && !enrollment?.rating && onRate) {
        tabs.push({
            key: 'rate',
            label: 'Calificar',
            content: (
                <div className="text-center py-8">
                    <h3 className="text-xl font-semibold text-gray-900 mb-4">Califica este curso</h3>
                    <p className="text-gray-600 mb-6">Tu opinión nos ayuda a mejorar</p>

                    <div className="flex justify-center gap-2 mb-6">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <button
                                key={star}
                                onClick={() => setRatingValue(star)}
                                className="focus:outline-none"
                            >
                                <Star
                                    className={`w-8 h-8 ${star <= ratingValue
                                            ? 'text-yellow-400 fill-current'
                                            : 'text-gray-300'
                                        } transition-colors`}
                                />
                            </button>
                        ))}
                    </div>

                    <textarea
                        className="w-full max-w-md p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        rows={4}
                        placeholder="Comparte tu experiencia..."
                        value={ratingFeedback}
                        onChange={(e) => setRatingFeedback(e.target.value)}
                    />

                    <div className="mt-6 flex justify-center gap-3">
                        <Button
                            variant="outline"
                            onClick={() => setShowRatingForm(false)}
                        >
                            Cancelar
                        </Button>
                        <Button
                            variant="primary"
                            onClick={() => onRate?.(ratingValue, ratingFeedback)}
                            disabled={ratingValue === 0}
                        >
                            Enviar calificación
                        </Button>
                    </div>
                </div>
            ),
        });
    }

    return (
        <div className="space-y-8">
            {/* Cabecera del curso */}
            <div className="relative h-64 md:h-96 rounded-xl overflow-hidden">
                <Image
                    src={course.cover_image || '/images/course-placeholder.jpg'}
                    alt={course.title}
                    fill
                    className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <div className="flex flex-wrap gap-2 mb-3">
                        <Badge variant="primary" dot>
                            {course.category?.name}
                        </Badge>
                        <Badge variant="warning" dot>
                            {difficultyConfig[course.difficulty]?.label}
                        </Badge>
                    </div>
                    <h1 className="text-3xl md:text-4xl font-bold mb-2">{course.title}</h1>
                    <p className="text-white/80 text-lg max-w-2xl">{course.short_description}</p>
                </div>
            </div>

            {/* Grid principal */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Contenido principal */}
                <div className="lg:col-span-2">
                    <Tabs tabs={tabs} />
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    {/* Tarjeta de inscripción */}
                    <Card variant="elevated">
                        <CardContent className="p-6">
                            <div className="text-center mb-4">
                                <span className="text-3xl font-bold text-primary-600">
                                    {formatCurrency(currentPrice)}
                                </span>
                                {course.discount_price && (
                                    <span className="ml-2 text-sm text-gray-400 line-through">
                                        {formatCurrency(course.price)}
                                    </span>
                                )}
                            </div>

                            {isEnrolled ? (
                                <div className="text-center">
                                    <div className="bg-green-50 text-green-700 p-3 rounded-lg mb-4 flex items-center justify-center gap-2">
                                        <CheckCircle className="w-5 h-5" />
                                        <span>Ya estás inscrito en este curso</span>
                                    </div>
                                    {(enrollment?.status === 'COMPLETED' || enrollment?.status === 'CERTIFIED') && (
                                        <Button variant="primary" fullWidth>
                                            Ver certificado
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

                            <div className="mt-4 pt-4 border-t border-gray-100 space-y-3">
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">Inicio:</span>
                                    <span className="font-medium">{formatDate(course.start_date)}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">Duración:</span>
                                    <span className="font-medium">{course.duration_hours} horas ({course.duration_weeks} semanas)</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">Modalidad:</span>
                                    <span className="font-medium flex items-center gap-1">
                                        <ModalityIcon className="w-4 h-4" />
                                        {modality?.label}
                                    </span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">Cupos:</span>
                                    <span className="font-medium">{availableSlots} disponibles</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Información adicional */}
                    <Card variant="bordered">
                        <CardHeader>
                            <CardTitle className="text-lg">Información del curso</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            <div className="flex items-start gap-3">
                                <Calendar className="w-5 h-5 text-primary-500 mt-0.5" />
                                <div>
                                    <p className="text-sm font-medium text-gray-900">Fechas importantes</p>
                                    <p className="text-xs text-gray-500">
                                        Inscripciones: {formatDate(course.enrollment_start)} - {formatDate(course.enrollment_end)}
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <Clock className="w-5 h-5 text-primary-500 mt-0.5" />
                                <div>
                                    <p className="text-sm font-medium text-gray-900">Dedicación</p>
                                    <p className="text-xs text-gray-500">
                                        {course.hours_per_week || course.duration_hours / course.duration_weeks} horas semanales
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <Award className="w-5 h-5 text-primary-500 mt-0.5" />
                                <div>
                                    <p className="text-sm font-medium text-gray-900">Certificación</p>
                                    <p className="text-xs text-gray-500">
                                        Certificado digital con código QR de validación
                                    </p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
};

CourseDetails.displayName = 'CourseDetails';
