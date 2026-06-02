/**
 * Funciones de formateo para la aplicación
 */

import { format, formatDistance, formatRelative, parseISO, isValid } from 'date-fns';
import { es } from 'date-fns/locale';

/**
 * Formatea un número como moneda peruana
 */
export const formatCurrency = (amount: number | string): string => {
    const value = typeof amount === 'string' ? parseFloat(amount) : amount;
    if (isNaN(value) || typeof value !== 'number') return 'S/ 0.00';
    return new Intl.NumberFormat('es-PE', {
        style: 'currency',
        currency: 'PEN',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(value);
};

/**
 * Formatea un número con separadores de miles
 */
export const formatNumber = (num: number): string => {
    if (typeof num !== 'number') return '0';
    return new Intl.NumberFormat('es-PE').format(num);
};

/**
 * Procesa cualquier entrada y devuelve un objeto Date válido o null
 */
const toValidDate = (input: any): Date | null => {
    if (!input) return null;
    
    try {
        let d: Date;
        if (input instanceof Date) {
            d = input;
        } else if (typeof input === 'string') {
            d = parseISO(input);
            if (!isValid(d)) d = new Date(input);
        } else {
            d = new Date(input);
        }
        
        return isValid(d) ? d : null;
    } catch {
        return null;
    }
};

/**
 * Formatea una fecha de manera 100% segura
 */
export const formatDate = (date: any, formatStr: string = 'dd/MM/yyyy'): string => {
    const d = toValidDate(date);
    if (!d) return 'Sin fecha';
    
    try {
        // Doble verificación antes de llamar a la librería externa
        if (!(d instanceof Date) || isNaN(d.getTime())) {
            return 'Fecha inválida';
        }
        return format(d, formatStr, { locale: es });
    } catch (err) {
        return 'Error fecha';
    }
};

/**
 * Formatea fecha y hora
 */
export const formatDateTime = (date: any): string => {
    const d = toValidDate(date);
    if (!d) return 'Sin fecha';
    
    try {
        if (!(d instanceof Date) || isNaN(d.getTime())) return 'Fecha inválida';
        return format(d, 'dd/MM/yyyy HH:mm', { locale: es });
    } catch {
        return 'Error fecha';
    }
};

/**
 * Formatea fecha relativa
 */
export const formatRelativeTime = (date: any): string => {
    const d = toValidDate(date);
    if (!d) return 'Recientemente';
    
    try {
        if (!(d instanceof Date) || isNaN(d.getTime())) return 'Hace poco';
        return formatDistance(d, new Date(), { addSuffix: true, locale: es });
    } catch {
        return 'Hace poco';
    }
};

/**
 * Formatea fecha relativa completa
 */
export const formatRelativeDate = (date: any): string => {
    const d = toValidDate(date);
    if (!d) return 'Recientemente';
    
    try {
        if (!(d instanceof Date) || isNaN(d.getTime())) return 'Recientemente';
        return formatRelative(d, new Date(), { locale: es });
    } catch {
        return 'Recientemente';
    }
};

/**
 * Formatea duración en horas
 */
export const formatDuration = (hours: number): string => {
    if (typeof hours !== 'number') return '0 horas';
    const h = Math.floor(hours);
    const m = Math.round((hours - h) * 60);
    if (h === 0) return `${m} minutos`;
    if (m === 0) return `${h} ${h === 1 ? 'hora' : 'horas'}`;
    return `${h} ${h === 1 ? 'hora' : 'horas'} y ${m} minutos`;
};

/**
 * Formatea celular peruano
 */
export const formatPhoneNumber = (phone: string): string => {
    if (!phone) return '';
    const cleaned = String(phone).replace(/\D/g, '');
    if (cleaned.length === 9) {
        return `${cleaned.slice(0, 3)} ${cleaned.slice(3, 6)} ${cleaned.slice(6)}`;
    }
    return phone;
};

/**
 * Formatea DNI
 */
export const formatDNI = (dni: string): string => {
    if (!dni) return '';
    const cleaned = String(dni).replace(/\D/g, '');
    if (cleaned.length === 8) return cleaned.replace(/(\d{4})(\d{4})/, '$1-$2');
    return dni;
};

/**
 * Obtiene iniciales
 */
export const getInitials = (firstName: string, lastName: string): string => {
    const first = String(firstName || '').charAt(0);
    const last = String(lastName || '').charAt(0);
    return (first + last).toUpperCase() || '?';
};

// ... (resto de funciones de utilidad sin cambios de lógica pero con protecciones básicas)
export const formatPercentage = (v: number, d: number = 2) => `${Number(v || 0).toFixed(d)}%`;
export const truncateText = (t: string, m: number = 100) => (t && t.length > m) ? t.substring(0, m).trim() + '...' : t;
export const capitalizeWords = (t: string) => String(t || '').toLowerCase().replace(/\b\w/g, l => l.toUpperCase());
export const slugify = (t: string) => String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
export const formatFileSize = (b: number) => {
    if (!b) return '0 Bytes';
    const i = Math.floor(Math.log(b) / Math.log(1024));
    return `${(b / Math.pow(1024, i)).toFixed(2)} ${['Bytes', 'KB', 'MB', 'GB'][i]}`;
};
