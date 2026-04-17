'use client';

import React from 'react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Schedule } from '@/types';
import { Clock, MapPin, Video, Calendar } from 'lucide-react';

interface ScheduleDisplayProps {
    schedules: Schedule[];
}

const dayNames: Record<number, string> = {
    1: 'Lunes',
    2: 'Martes',
    3: 'Miércoles',
    4: 'Jueves',
    5: 'Viernes',
    6: 'Sábado',
    7: 'Domingo',
};

export const ScheduleDisplay: React.FC<ScheduleDisplayProps> = ({ schedules }) => {
    if (schedules.length === 0) {
        return (
            <div className="text-center py-8 text-gray-500">
                <Calendar className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                <p>No hay horarios disponibles</p>
            </div>
        );
    }

    const groupedSchedules = schedules.reduce((acc, schedule) => {
        const day = schedule.day_of_week;
        if (!acc[day]) acc[day] = [];
        acc[day].push(schedule);
        return acc;
    }, {} as Record<number, Schedule[]>);

    const sortedDays = Object.keys(groupedSchedules)
        .map(Number)
        .sort((a, b) => a - b);

    return (
        <div className="space-y-4">
            {sortedDays.map((day) => (
                <Card key={day} variant="bordered">
                    <div className="p-4">
                        <h3 className="text-lg font-semibold text-gray-900 mb-3">
                            {dayNames[day]}
                        </h3>
                        <div className="space-y-3">
                            {groupedSchedules[day].map((schedule, idx) => (
                                <div
                                    key={idx}
                                    className="flex flex-wrap items-center justify-between gap-4 p-3 bg-gray-50 rounded-lg"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="flex items-center gap-2 text-gray-600">
                                            <Clock className="w-4 h-4" />
                                            <span className="font-medium">
                                                {schedule.start_time} - {schedule.end_time}
                                            </span>
                                        </div>
                                        {schedule.room && (
                                            <div className="flex items-center gap-2 text-gray-600">
                                                <MapPin className="w-4 h-4" />
                                                <span>{schedule.room}</span>
                                            </div>
                                        )}
                                    </div>
                                    {schedule.meeting_link && (
                                        <a
                                            href={schedule.meeting_link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-2 text-primary-600 hover:text-primary-700"
                                        >
                                            <Video className="w-4 h-4" />
                                            <span className="text-sm">Enlace de reunión</span>
                                        </a>
                                    )}
                                    {!schedule.is_active && (
                                        <Badge variant="warning" size="sm">
                                            Horario modificado
                                        </Badge>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </Card>
            ))}
        </div>
    );
};

ScheduleDisplay.displayName = 'ScheduleDisplay';
