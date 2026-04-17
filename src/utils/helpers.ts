/**
 * Funciones auxiliares generales
 */

import { ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Combina clases de Tailwind CSS
 */
export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

/**
 * Espera un tiempo determinado (para simulación)
 */
export const sleep = (ms: number): Promise<void> => {
    return new Promise(resolve => setTimeout(resolve, ms));
};

/**
 * Copia texto al portapapeles
 */
export const copyToClipboard = async (text: string): Promise<boolean> => {
    try {
        await navigator.clipboard.writeText(text);
        return true;
    } catch (err) {
        console.error('Error copying to clipboard:', err);
        return false;
    }
};

/**
 * Descarga un archivo desde URL
 */
export const downloadFile = (url: string, filename: string): void => {
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};

/**
 * Abre una URL en nueva pestaña
 */
export const openInNewTab = (url: string): void => {
    window.open(url, '_blank', 'noopener,noreferrer');
};

/**
 * Detecta si es un dispositivo móvil
 */
export const isMobileDevice = (): boolean => {
    if (typeof window === 'undefined') return false;
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
        window.navigator.userAgent
    );
};

/**
 * Detecta si la aplicación está en modo desarrollo
 */
export const isDevelopment = (): boolean => {
    return process.env.NODE_ENV === 'development';
};

/**
 * Detecta si la aplicación está en modo producción
 */
export const isProduction = (): boolean => {
    return process.env.NODE_ENV === 'production';
};

/**
 * Obtiene el valor de una cookie
 */
export const getCookie = (name: string): string | null => {
    if (typeof document === 'undefined') return null;
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop()?.split(';').shift() || null;
    return null;
};

/**
 * Establece una cookie
 */
export const setCookie = (name: string, value: string, days: number = 7): void => {
    if (typeof document === 'undefined') return;
    const date = new Date();
    date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
    document.cookie = `${name}=${value};expires=${date.toUTCString()};path=/`;
};

/**
 * Elimina una cookie
 */
export const deleteCookie = (name: string): void => {
    if (typeof document === 'undefined') return;
    document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/;`;
};

/**
 * Parsea errores de API
 */
export const parseApiError = (error: any): string => {
    if (error.response?.data?.message) {
        return error.response.data.message;
    }
    if (error.response?.data?.error) {
        return error.response.data.error;
    }
    if (error.message) {
        return error.message;
    }
    return 'Ocurrió un error inesperado';
};

/**
 * Genera un ID único
 */
export const generateUniqueId = (): string => {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * Ordena un array de objetos por una propiedad
 */
export const sortBy = <T>(array: T[], key: keyof T, ascending: boolean = true): T[] => {
    return [...array].sort((a, b) => {
        if (a[key] < b[key]) return ascending ? -1 : 1;
        if (a[key] > b[key]) return ascending ? 1 : -1;
        return 0;
    });
};

/**
 * Agrupa un array de objetos por una propiedad
 */
export const groupBy = <T>(array: T[], key: keyof T): Record<string, T[]> => {
    return array.reduce((result, item) => {
        const groupKey = String(item[key]);
        if (!result[groupKey]) {
            result[groupKey] = [];
        }
        result[groupKey].push(item);
        return result;
    }, {} as Record<string, T[]>);
};

/**
 * Filtra un array por búsqueda en múltiples campos
 */
export const filterBySearch = <T>(
    array: T[],
    searchTerm: string,
    searchFields: (keyof T)[]
): T[] => {
    if (!searchTerm) return array;

    const term = searchTerm.toLowerCase();
    return array.filter(item =>
        searchFields.some(field => {
            const value = item[field];
            return value && String(value).toLowerCase().includes(term);
        })
    );
};

/**
 * Obtiene la diferencia entre dos objetos
 */
export const getObjectDiff = <T extends Record<string, any>>(obj1: T, obj2: T): Partial<T> => {
    const diff: Partial<T> = {};

    Object.keys(obj1).forEach(key => {
        if (obj1[key] !== obj2[key]) {
            diff[key as keyof T] = obj2[key];
        }
    });

    return diff;
};

/**
 * Escapa caracteres HTML especiales
 */
export const escapeHtml = (text: string): string => {
    const htmlEntities: Record<string, string> = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
    };
    return text.replace(/[&<>"']/g, char => htmlEntities[char]);
};

/**
 * Descapitaliza texto HTML
 */
export const unescapeHtml = (text: string): string => {
    const htmlEntities: Record<string, string> = {
        '&amp;': '&',
        '&lt;': '<',
        '&gt;': '>',
        '&quot;': '"',
        '&#39;': "'",
    };
    return text.replace(/&amp;|&lt;|&gt;|&quot;|&#39;/g, char => htmlEntities[char]);
};
