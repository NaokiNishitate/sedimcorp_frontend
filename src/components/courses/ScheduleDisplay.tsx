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
            <div className="text-center py-12 bg-gray-50 dark:bg-navy-900/50 rounded-3xl border border-dashed border-gray-200 dark:border-navy-700">
                <Calendar className="w-12 h-12 mx-auto mb-3 text-gray-300 dark:text-navy-700" />
                <p className="text-gray-500 dark:text-navy-400 font-medium">No hay horarios disponibles para este curso</p>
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
        <div className="space-y-6">
            {sortedDays.map((day) => (
                <div key={day} className="bg-white dark:bg-navy-900 rounded-3xl border border-gray-100 dark:border-navy-800 p-6 shadow-sm">
                    <div className="flex items-center gap-3 mb-5">
                        <div className="w-1.5 h-6 bg-primary-500 rounded-full"></div>
                        <h3 className="text-xl font-black text-navy-800 dark:text-white tracking-tighter uppercase transition-colors">
                            {dayNames[day]}
                        </h3>
                    </div>
                    <div className="space-y-3">
                        {groupedSchedules[day].map((schedule, idx) => (
                            <div
                                key={idx}
                                className="flex flex-wrap items-center justify-between gap-4 p-4 bg-gray-50/50 dark:bg-navy-800/30 rounded-2xl border border-gray-100 dark:border-navy-700/50 transition-all hover:border-primary-100 dark:hover:border-navy-600"
                            >
                                <div className="flex items-center gap-6">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-white dark:bg-navy-800 rounded-xl shadow-sm border border-gray-50 dark:border-navy-700">
                                            <Clock className="w-4 h-4 text-primary-500" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-black text-gray-400 dark:text-navy-500 uppercase tracking-widest mb-0.5">Horario</p>
                                            <p className="font-bold text-sm text-navy-800 dark:text-navy-200">
                                                {schedule.start_time} - {schedule.end_time}
                                            </p>
                                        </div>
                                    </div>
                                    {schedule.room && (
                                        <div className="flex items-center gap-3">
                                            <div className="p-2 bg-white dark:bg-navy-800 rounded-xl shadow-sm border border-gray-50 dark:border-navy-700">
                                                <MapPin className="w-4 h-4 text-emerald-500" />
                                            </div>
                                            <div>
                                                <p className="text-[10px] font-black text-gray-400 dark:text-navy-500 uppercase tracking-widest mb-0.5">Ubicación</p>
                                                <p className="font-bold text-sm text-navy-800 dark:text-navy-200">{schedule.room}</p>
                                            </div>
                                        </div>
                                    )}
                                </div>
                                {schedule.meeting_link && (
                                    <a
                                        href={schedule.meeting_link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 px-5 py-2.5 bg-navy-800 dark:bg-primary-600 text-white rounded-xl hover:bg-navy-900 dark:hover:bg-primary-500 transition-all shadow-lg shadow-navy-800/20 dark:shadow-primary-600/20 group"
                                    >
                                        <Video className="w-4 h-4 group-hover:scale-110 transition-transform" />
                                        <span className="text-[10px] font-black uppercase tracking-[0.1em]">Enlace de Clase</span>
                                    </a>
                                )}
                                {!schedule.is_active && (
                                    <Badge className="bg-amber-100 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400 border-none font-black text-[9px] uppercase tracking-widest">
                                        Modificado
                                    </Badge>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
};

ScheduleDisplay.displayName = 'ScheduleDisplay';
