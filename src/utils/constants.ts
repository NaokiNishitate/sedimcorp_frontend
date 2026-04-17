/**
 * Constantes globales de la aplicación
 */

// URLs base
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
export const APP_NAME = process.env.NEXT_PUBLIC_APP_NAME || 'SEDIMCORP';
export const APP_DESCRIPTION = process.env.NEXT_PUBLIC_APP_DESCRIPTION || 'Plataforma de Certificación Digital';

// Rutas de la aplicación
export const ROUTES = {
    HOME: '/',
    LOGIN: '/login',
    REGISTER: '/register',
    FORGOT_PASSWORD: '/forgot-password',
    RESET_PASSWORD: '/reset-password',
    DASHBOARD: '/dashboard',
    ADMIN: '/admin',
    COURSES: '/courses',
    CERTIFICATES: '/certificates',
    VALIDATE: '/validate',
    ABOUT: '/about',
    CONTACT: '/contact',
} as const;

// Tipos de usuario
export const USER_TYPES = {
    ADMIN: 'ADMIN',
    STAFF: 'STAFF',
    INSTRUCTOR: 'INSTRUCTOR',
    PARTICIPANT: 'PARTICIPANT',
} as const;

export const USER_TYPE_LABELS: Record<string, string> = {
    [USER_TYPES.ADMIN]: 'Administrador',
    [USER_TYPES.STAFF]: 'Personal',
    [USER_TYPES.INSTRUCTOR]: 'Instructor',
    [USER_TYPES.PARTICIPANT]: 'Participante',
};

// Estados de curso
export const COURSE_STATUS = {
    DRAFT: 'DRAFT',
    PUBLISHED: 'PUBLISHED',
    IN_PROGRESS: 'IN_PROGRESS',
    COMPLETED: 'COMPLETED',
    CANCELLED: 'CANCELLED',
} as const;

export const COURSE_STATUS_LABELS: Record<string, string> = {
    [COURSE_STATUS.DRAFT]: 'Borrador',
    [COURSE_STATUS.PUBLISHED]: 'Publicado',
    [COURSE_STATUS.IN_PROGRESS]: 'En progreso',
    [COURSE_STATUS.COMPLETED]: 'Finalizado',
    [COURSE_STATUS.CANCELLED]: 'Cancelado',
};

// Estados de inscripción
export const ENROLLMENT_STATUS = {
    PENDING: 'PENDING',
    CONFIRMED: 'CONFIRMED',
    IN_PROGRESS: 'IN_PROGRESS',
    COMPLETED: 'COMPLETED',
    CERTIFIED: 'CERTIFIED',
    CANCELLED: 'CANCELLED',
    REFUNDED: 'REFUNDED',
} as const;

export const ENROLLMENT_STATUS_LABELS: Record<string, string> = {
    [ENROLLMENT_STATUS.PENDING]: 'Pendiente',
    [ENROLLMENT_STATUS.CONFIRMED]: 'Confirmada',
    [ENROLLMENT_STATUS.IN_PROGRESS]: 'En progreso',
    [ENROLLMENT_STATUS.COMPLETED]: 'Completada',
    [ENROLLMENT_STATUS.CERTIFIED]: 'Certificada',
    [ENROLLMENT_STATUS.CANCELLED]: 'Cancelada',
    [ENROLLMENT_STATUS.REFUNDED]: 'Reembolsada',
};

// Estados de certificado
export const CERTIFICATE_STATUS = {
    PENDING: 'PENDING',
    GENERATED: 'GENERATED',
    SENT: 'SENT',
    DOWNLOADED: 'DOWNLOADED',
    VALIDATED: 'VALIDATED',
    CANCELLED: 'CANCELLED',
} as const;

export const CERTIFICATE_STATUS_LABELS: Record<string, string> = {
    [CERTIFICATE_STATUS.PENDING]: 'Pendiente',
    [CERTIFICATE_STATUS.GENERATED]: 'Generado',
    [CERTIFICATE_STATUS.SENT]: 'Enviado',
    [CERTIFICATE_STATUS.DOWNLOADED]: 'Descargado',
    [CERTIFICATE_STATUS.VALIDATED]: 'Validado',
    [CERTIFICATE_STATUS.CANCELLED]: 'Anulado',
};

// Estados de pago
export const PAYMENT_STATUS = {
    PENDING: 'PENDING',
    PROCESSING: 'PROCESSING',
    COMPLETED: 'COMPLETED',
    FAILED: 'FAILED',
    REFUNDED: 'REFUNDED',
    CANCELLED: 'CANCELLED',
} as const;

export const PAYMENT_STATUS_LABELS: Record<string, string> = {
    [PAYMENT_STATUS.PENDING]: 'Pendiente',
    [PAYMENT_STATUS.PROCESSING]: 'Procesando',
    [PAYMENT_STATUS.COMPLETED]: 'Completado',
    [PAYMENT_STATUS.FAILED]: 'Fallido',
    [PAYMENT_STATUS.REFUNDED]: 'Reembolsado',
    [PAYMENT_STATUS.CANCELLED]: 'Cancelado',
};

// Métodos de pago
export const PAYMENT_METHODS = {
    YAPE: 'YAPE',
    PLIN: 'PLIN',
    IZIPAY: 'IZIPAY',
    TRANSFER: 'TRANSFER',
    CASH: 'CASH',
} as const;

export const PAYMENT_METHOD_LABELS: Record<string, string> = {
    [PAYMENT_METHODS.YAPE]: 'Yape',
    [PAYMENT_METHODS.PLIN]: 'Plin',
    [PAYMENT_METHODS.IZIPAY]: 'Tarjeta (Izipay)',
    [PAYMENT_METHODS.TRANSFER]: 'Transferencia bancaria',
    [PAYMENT_METHODS.CASH]: 'Efectivo',
};

// Días de la semana
export const WEEKDAYS = [
    { value: 1, label: 'Lunes' },
    { value: 2, label: 'Martes' },
    { value: 3, label: 'Miércoles' },
    { value: 4, label: 'Jueves' },
    { value: 5, label: 'Viernes' },
    { value: 6, label: 'Sábado' },
    { value: 7, label: 'Domingo' },
];

// Niveles de dificultad
export const DIFFICULTY_LEVELS = {
    BASIC: 'BASIC',
    INTERMEDIATE: 'INTERMEDIATE',
    ADVANCED: 'ADVANCED',
    SPECIALIZED: 'SPECIALIZED',
} as const;

export const DIFFICULTY_LABELS: Record<string, string> = {
    [DIFFICULTY_LEVELS.BASIC]: 'Básico',
    [DIFFICULTY_LEVELS.INTERMEDIATE]: 'Intermedio',
    [DIFFICULTY_LEVELS.ADVANCED]: 'Avanzado',
    [DIFFICULTY_LEVELS.SPECIALIZED]: 'Especializado',
};

// Modalidades
export const MODALITIES = {
    ONLINE: 'ONLINE',
    ONLINE_ASYNC: 'ONLINE_ASYNC',
    PRESENTIAL: 'PRESENTIAL',
    MIXED: 'MIXED',
} as const;

export const MODALITY_LABELS: Record<string, string> = {
    [MODALITIES.ONLINE]: 'En línea (síncrono)',
    [MODALITIES.ONLINE_ASYNC]: 'En línea (asíncrono)',
    [MODALITIES.PRESENTIAL]: 'Presencial',
    [MODALITIES.MIXED]: 'Mixto',
};

// Paginación
export const DEFAULT_PAGE_SIZE = 10;
export const PAGE_SIZE_OPTIONS = [10, 20, 50, 100];

// Validación de archivos
export const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
export const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
export const ALLOWED_PDF_TYPES = ['application/pdf'];
export const ALLOWED_VOUCHER_TYPES = [...ALLOWED_IMAGE_TYPES, ...ALLOWED_PDF_TYPES];

// Expresiones regulares
export const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
export const DNI_REGEX = /^\d{8}$/;
export const RUC_REGEX = /^\d{11}$/;
export const PHONE_REGEX = /^9\d{8}$/;
export const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

// Mensajes de error
export const ERROR_MESSAGES = {
    REQUIRED: 'Este campo es requerido',
    INVALID_EMAIL: 'Ingrese un correo electrónico válido',
    INVALID_DNI: 'Ingrese un DNI válido (8 dígitos)',
    INVALID_RUC: 'Ingrese un RUC válido (11 dígitos)',
    INVALID_PHONE: 'Ingrese un número de celular válido (9 dígitos, empieza con 9)',
    INVALID_PASSWORD: 'La contraseña debe tener al menos 8 caracteres, una mayúscula, una minúscula y un número',
    PASSWORDS_NOT_MATCH: 'Las contraseñas no coinciden',
    FILE_TOO_LARGE: `El archivo excede el tamaño máximo de ${MAX_FILE_SIZE / (1024 * 1024)}MB`,
    INVALID_FILE_TYPE: 'Tipo de archivo no permitido',
} as const;

// Toast tiempos de duración
export const TOAST_DURATIONS = {
    SHORT: 2000,
    DEFAULT: 3000,
    LONG: 5000,
} as const;
