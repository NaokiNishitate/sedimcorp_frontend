/**
 * Funciones de validación para la aplicación
 */

import { EMAIL_REGEX, DNI_REGEX, RUC_REGEX, PHONE_REGEX, PASSWORD_REGEX } from './constants';

/**
 * Valida si un campo es requerido
 */
export const isRequired = (value: any): boolean => {
    if (value === null || value === undefined) return false;
    if (typeof value === 'string') return value.trim().length > 0;
    if (Array.isArray(value)) return value.length > 0;
    return true;
};

/**
 * Valida email
 */
export const isValidEmail = (email: string): boolean => {
    if (!email) return false;
    return EMAIL_REGEX.test(email);
};

/**
 * Valida DNI peruano
 */
export const isValidDNI = (dni: string): boolean => {
    if (!dni) return false;
    const cleanDNI = dni.replace(/\D/g, '');
    return DNI_REGEX.test(cleanDNI);
};

/**
 * Valida RUC peruano
 */
export const isValidRUC = (ruc: string): boolean => {
    if (!ruc) return false;
    const cleanRUC = ruc.replace(/\D/g, '');
    return RUC_REGEX.test(cleanRUC);
};

/**
 * Valida número de teléfono peruano
 */
export const isValidPhone = (phone: string): boolean => {
    if (!phone) return true; // Opcional
    const cleanPhone = phone.replace(/\D/g, '');
    return PHONE_REGEX.test(cleanPhone);
};

/**
 * Valida contraseña fuerte
 */
export const isValidPassword = (password: string): boolean => {
    if (!password) return false;
    return PASSWORD_REGEX.test(password);
};

/**
 * Valida que dos campos coincidan
 */
export const passwordsMatch = (password: string, confirmPassword: string): boolean => {
    return password === confirmPassword;
};

/**
 * Valida URL
 */
export const isValidURL = (url: string): boolean => {
    if (!url) return true;
    try {
        new URL(url);
        return true;
    } catch {
        return false;
    }
};

/**
 * Valida que el valor sea un número
 */
export const isNumber = (value: any): boolean => {
    return !isNaN(parseFloat(value)) && isFinite(value);
};

/**
 * Valida rango de números
 */
export const isInRange = (value: number, min: number, max: number): boolean => {
    return value >= min && value <= max;
};

/**
 * Valida longitud mínima
 */
export const minLength = (value: string, length: number): boolean => {
    if (!value) return false;
    return value.length >= length;
};

/**
 * Valida longitud máxima
 */
export const maxLength = (value: string, length: number): boolean => {
    if (!value) return true;
    return value.length <= length;
};

/**
 * Valida que el valor sea una fecha válida
 */
export const isValidDate = (date: string): boolean => {
    if (!date) return false;
    const parsed = new Date(date);
    return !isNaN(parsed.getTime());
};

/**
 * Valida que la fecha de fin sea posterior a la de inicio
 */
export const isDateRangeValid = (startDate: string, endDate: string): boolean => {
    if (!startDate || !endDate) return true;
    const start = new Date(startDate);
    const end = new Date(endDate);
    return end >= start;
};

/**
 * Valida archivo (tamaño y tipo)
 */
export const isValidFile = (
    file: File,
    maxSizeMB: number = 5,
    allowedTypes: string[] = ['image/jpeg', 'image/png', 'application/pdf']
): { valid: boolean; error?: string } => {
    if (!file) return { valid: false, error: 'Archivo requerido' };

    const maxSizeBytes = maxSizeMB * 1024 * 1024;
    if (file.size > maxSizeBytes) {
        return { valid: false, error: `El archivo excede ${maxSizeMB}MB` };
    }

    if (!allowedTypes.includes(file.type)) {
        return { valid: false, error: 'Tipo de archivo no permitido' };
    }

    return { valid: true };
};

/**
 * Valida monto de pago
 */
export const isValidPaymentAmount = (amount: number, minAmount: number = 1, maxAmount?: number): boolean => {
    if (amount < minAmount) return false;
    if (maxAmount && amount > maxAmount) return false;
    return true;
};

/**
 * Objeto con reglas de validación para formularios comunes
 */
export const validationRules = {
    email: {
        required: 'El correo electrónico es requerido',
        pattern: {
            value: EMAIL_REGEX,
            message: 'Ingrese un correo electrónico válido',
        },
    },
    dni: {
        required: 'El DNI es requerido',
        pattern: {
            value: DNI_REGEX,
            message: 'Ingrese un DNI válido (8 dígitos)',
        },
    },
    phone: {
        pattern: {
            value: PHONE_REGEX,
            message: 'Ingrese un número de celular válido (9 dígitos, empieza con 9)',
        },
    },
    password: {
        required: 'La contraseña es requerida',
        minLength: {
            value: 8,
            message: 'La contraseña debe tener al menos 8 caracteres',
        },
        pattern: {
            value: PASSWORD_REGEX,
            message: 'La contraseña debe tener al menos una mayúscula, una minúscula y un número',
        },
    },
    confirmPassword: {
        required: 'Debe confirmar la contraseña',
    },
};
