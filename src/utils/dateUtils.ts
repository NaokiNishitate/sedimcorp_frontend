/**
 * Utilidades para manejo de fechas
 */

import {
    format,
    parseISO,
    differenceInDays,
    differenceInHours,
    differenceInMinutes,
    addDays,
    addWeeks,
    addMonths,
    isAfter,
    isBefore,
    isToday,
    isTomorrow,
    isYesterday,
    startOfDay,
    endOfDay,
    startOfWeek,
    endOfWeek,
    startOfMonth,
    endOfMonth,
    eachDayOfInterval,
    eachWeekOfInterval,
    eachMonthOfInterval,
} from 'date-fns';
import { es } from 'date-fns/locale';

/**
 * Convierte string ISO a objeto Date
 */
export const parseDate = (dateString: string): Date => {
    return parseISO(dateString);
};

/**
 * Formatea fecha a string ISO
 */
export const toISOString = (date: Date): string => {
    return date.toISOString();
};

/**
 * Obtiene fecha actual en formato ISO
 */
export const getCurrentDateISO = (): string => {
    return new Date().toISOString();
};

/**
 * Verifica si una fecha está en el pasado
 */
export const isPastDate = (date: Date): boolean => {
    return isBefore(date, new Date());
};

/**
 * Verifica si una fecha está en el futuro
 */
export const isFutureDate = (date: Date): boolean => {
    return isAfter(date, new Date());
};

/**
 * Verifica si una fecha es hoy
 */
export const isDateToday = (date: Date): boolean => {
    return isToday(date);
};

/**
 * Verifica si una fecha es mañana
 */
export const isDateTomorrow = (date: Date): boolean => {
    return isTomorrow(date);
};

/**
 * Verifica si una fecha fue ayer
 */
export const isDateYesterday = (date: Date): boolean => {
    return isYesterday(date);
};

/**
 * Obtiene diferencia en días entre dos fechas
 */
export const daysBetween = (start: Date, end: Date): number => {
    return differenceInDays(end, start);
};

/**
 * Obtiene diferencia en horas entre dos fechas
 */
export const hoursBetween = (start: Date, end: Date): number => {
    return differenceInHours(end, start);
};

/**
 * Obtiene diferencia en minutos entre dos fechas
 */
export const minutesBetween = (start: Date, end: Date): number => {
    return differenceInMinutes(end, start);
};

/**
 * Agrega días a una fecha
 */
export const addDaysToDate = (date: Date, days: number): Date => {
    return addDays(date, days);
};

/**
 * Agrega semanas a una fecha
 */
export const addWeeksToDate = (date: Date, weeks: number): Date => {
    return addWeeks(date, weeks);
};

/**
 * Agrega meses a una fecha
 */
export const addMonthsToDate = (date: Date, months: number): Date => {
    return addMonths(date, months);
};

/**
 * Obtiene inicio del día
 */
export const getStartOfDay = (date: Date): Date => {
    return startOfDay(date);
};

/**
 * Obtiene fin del día
 */
export const getEndOfDay = (date: Date): Date => {
    return endOfDay(date);
};

/**
 * Obtiene inicio de la semana (lunes)
 */
export const getStartOfWeek = (date: Date): Date => {
    return startOfWeek(date, { weekStartsOn: 1 });
};

/**
 * Obtiene fin de la semana (domingo)
 */
export const getEndOfWeek = (date: Date): Date => {
    return endOfWeek(date, { weekStartsOn: 1 });
};

/**
 * Obtiene inicio del mes
 */
export const getStartOfMonth = (date: Date): Date => {
    return startOfMonth(date);
};

/**
 * Obtiene fin del mes
 */
export const getEndOfMonth = (date: Date): Date => {
    return endOfMonth(date);
};

/**
 * Obtiene array de días en un rango
 */
export const getDaysInRange = (start: Date, end: Date): Date[] => {
    return eachDayOfInterval({ start, end });
};

/**
 * Obtiene array de semanas en un rango
 */
export const getWeeksInRange = (start: Date, end: Date): Date[] => {
    return eachWeekOfInterval({ start, end }, { weekStartsOn: 1 });
};

/**
 * Obtiene array de meses en un rango
 */
export const getMonthsInRange = (start: Date, end: Date): Date[] => {
    return eachMonthOfInterval({ start, end });
};

/**
 * Verifica si dos fechas están en el mismo día
 */
export const isSameDay = (date1: Date, date2: Date): boolean => {
    return format(date1, 'yyyy-MM-dd') === format(date2, 'yyyy-MM-dd');
};

/**
 * Verifica si dos fechas están en la misma semana
 */
export const isSameWeek = (date1: Date, date2: Date): boolean => {
    const week1 = getStartOfWeek(date1);
    const week2 = getStartOfWeek(date2);
    return isSameDay(week1, week2);
};

/**
 * Verifica si dos fechas están en el mismo mes
 */
export const isSameMonth = (date1: Date, date2: Date): boolean => {
    return date1.getMonth() === date2.getMonth() && date1.getFullYear() === date2.getFullYear();
};

/**
 * Obtiene el número de semana del año (ISO)
 */
export const getWeekNumber = (date: Date): number => {
    const startOfYear = new Date(date.getFullYear(), 0, 1);
    const days = differenceInDays(date, startOfYear);
    return Math.ceil((days + startOfYear.getDay() + 1) / 7);
};

/**
 * Obtiene rango de fechas para un curso
 */
export interface DateRange {
    start: Date;
    end: Date;
}

export const getCourseDateRange = (startDate: string, endDate: string): DateRange => {
    return {
        start: parseISO(startDate),
        end: parseISO(endDate),
    };
};

/**
 * Verifica si una fecha está dentro del período de inscripción
 */
export const isEnrollmentOpen = (enrollmentStart: string, enrollmentEnd: string): boolean => {
    const now = new Date();
    const start = parseISO(enrollmentStart);
    const end = parseISO(enrollmentEnd);
    return isAfter(now, start) && isBefore(now, end);
};

/**
 * Calcula progreso de un curso basado en fechas
 */
export const getCourseProgress = (startDate: string, endDate: string): number => {
    const start = parseISO(startDate);
    const end = parseISO(endDate);
    const now = new Date();

    if (isBefore(now, start)) return 0;
    if (isAfter(now, end)) return 100;

    const total = differenceInDays(end, start);
    const elapsed = differenceInDays(now, start);

    return Math.round((elapsed / total) * 100);
};
