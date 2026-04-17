/**
 * Configuración general del sitio SEDIMCORP
 */

export const siteConfig = {
    name: 'SEDIMCORP',
    title: 'SEDIMCORP - Certificados Digitales',
    description: 'Plataforma de generación y validación de constancias y certificados digitales para profesionales.',
    url: process.env.NEXT_PUBLIC_APP_URL || 'https://sedimcorp.com',
    ogImage: 'https://sedimcorp.com/og.jpg',
    links: {
        github: 'https://github.com/sedimcorp',
        linkedin: 'https://linkedin.com/company/sedimcorp',
        facebook: 'https://facebook.com/sedimcorp',
        instagram: 'https://instagram.com/sedimcorp',
    },
    contact: {
        email: process.env.NEXT_PUBLIC_SUPPORT_EMAIL || 'info@sedimcorp.com',
        phone: process.env.NEXT_PUBLIC_SUPPORT_PHONE || '+51 999 999 999',
        address: 'Av. Principal 123, Trujillo - Perú',
    },
    company: {
        name: 'SEDIMCORP EIRL',
        ruc: '20601234567',
        phone: '(044) 123456',
    },
};

export const apiConfig = {
    baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000',
    timeout: 30000,
    endpoints: {
        auth: {
            login: '/api/auth/token/',
            refresh: '/api/auth/token/refresh/',
            register: '/api/users/register/',
            me: '/api/users/me/',
            logout: '/api/users/logout/',
            changePassword: '/api/users/change-password/',
            resetPassword: '/api/users/reset-password/',
            resetPasswordConfirm: '/api/users/reset-password/confirm/',
        },
        users: {
            list: '/api/users/',
            detail: '/api/users/{id}/',
            activities: '/api/users/{id}/activities/',
        },
        courses: {
            list: '/api/events/courses/',
            detail: '/api/events/courses/{slug}/',
            enroll: '/api/events/courses/{slug}/enroll/',
            rate: '/api/events/courses/{slug}/rate/',
        },
        certificates: {
            list: '/api/certificates/certificates/',
            generate: '/api/certificates/certificates/generate/',
            generateBatch: '/api/certificates/certificates/generate_batch/',
            download: '/api/certificates/certificates/{id}/download/',
            validate: '/api/certificates/validate/',
        },
        payments: {
            methods: '/api/payments/methods/',
            create: '/api/payments/payments/',
            confirm: '/api/payments/payments/{id}/confirm/',
        },
    },
};

export const validationConfig = {
    baseUrl: process.env.NEXT_PUBLIC_VALIDATION_BASE_URL || 'http://localhost:3000/validate',
    qrSize: 200,
};

export const paginationConfig = {
    defaultPageSize: 10,
    pageSizeOptions: [10, 20, 50, 100],
};

export const uploadConfig = {
    maxSize: 5 * 1024 * 1024, // 5MB
    acceptedTypes: ['image/jpeg', 'image/png', 'application/pdf'],
    maxFiles: 5,
};
