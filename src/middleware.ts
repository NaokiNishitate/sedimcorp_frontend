import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Rutas públicas que no requieren autenticación
const publicRoutes = [
    '/',
    '/login',
    '/register',
    '/forgot-password',
    '/reset-password',
    '/validate',
    '/validate/result',
    '/courses',
    '/about',
    '/contact',
];

// Rutas que requieren autenticación
const protectedRoutes = [
    '/dashboard',
    '/profile',
    '/certificates',
    '/payments',
    '/settings',
];

// Rutas de administración
const adminRoutes = [
    '/admin',
];

// Rutas de staff
const staffRoutes = [
    '/staff',
];

// Rutas de instructor
const instructorRoutes = [
    '/instructor',
];

// Rutas estáticas permitidas sin autenticación
const staticRoutes = [
    '/_next',
    '/favicon.ico',
    '/images',
    '/fonts',
    '/api',
];

/**
 * Verifica si una ruta es pública
 */
const isPublicRoute = (pathname: string): boolean => {
    return publicRoutes.some(route =>
        pathname === route || pathname.startsWith(`${route}/`)
    );
};

/**
 * Verifica si una ruta es estática
 */
const isStaticRoute = (pathname: string): boolean => {
    return staticRoutes.some(route =>
        pathname.startsWith(route)
    );
};

/**
 * Verifica si una ruta requiere protección
 */
const isProtectedRoute = (pathname: string): boolean => {
    return protectedRoutes.some(route =>
        pathname.startsWith(route)
    );
};

/**
 * Verifica si una ruta es de administración
 */
const isAdminRoute = (pathname: string): boolean => {
    return adminRoutes.some(route =>
        pathname.startsWith(route)
    );
};

/**
 * Verifica si una ruta es de staff
 */
const isStaffRoute = (pathname: string): boolean => {
    return staffRoutes.some(route =>
        pathname.startsWith(route)
    );
};

/**
 * Verifica si una ruta es de instructor
 */
const isInstructorRoute = (pathname: string): boolean => {
    return instructorRoutes.some(route =>
        pathname.startsWith(route)
    );
};

/**
 * Decodifica el token JWT para obtener el payload
 */
const decodeToken = (token: string): any | null => {
    try {
        const base64Url = token.split('.')[1];
        const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
        const jsonPayload = decodeURIComponent(
            atob(base64)
                .split('')
                .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
                .join('')
        );
        return JSON.parse(jsonPayload);
    } catch (error) {
        console.error('Error decoding token:', error);
        return null;
    }
};

/**
 * Middleware principal
 */
export function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    // Permitir rutas estáticas
    if (isStaticRoute(pathname)) {
        return NextResponse.next();
    }

    // Obtener token de las cookies
    const accessToken = request.cookies.get('access_token')?.value;
    const refreshToken = request.cookies.get('refresh_token')?.value;

    // Verificar si la ruta es pública
    const isPublic = isPublicRoute(pathname);

    // Si no hay token y la ruta no es pública, redirigir a login
    if (!accessToken && !isPublic) {
        const loginUrl = new URL('/login', request.url);
        loginUrl.searchParams.set('redirect', pathname);
        return NextResponse.redirect(loginUrl);
    }

    // Si hay token y está en ruta pública de auth, redirigir según rol
    if (accessToken && (pathname === '/login' || pathname === '/register')) {
        try {
            const payload = decodeToken(accessToken);
            const userType = payload?.user_type;

            if (userType === 'ADMIN') {
                return NextResponse.redirect(new URL('/admin', request.url));
            }
            return NextResponse.redirect(new URL('/dashboard', request.url));
        } catch {
            return NextResponse.redirect(new URL('/login', request.url));
        }
    }

    // Verificar roles para rutas protegidas
    if (accessToken) {
        try {
            const payload = decodeToken(accessToken);
            const userType = payload?.user_type;

            // Verificar expiración del token
            const exp = payload?.exp;
            if (exp && exp * 1000 < Date.now()) {
                // Token expirado, redirigir a login
                const response = NextResponse.redirect(new URL('/login', request.url));
                response.cookies.delete('access_token');
                response.cookies.delete('refresh_token');
                return response;
            }

            // Ruta de admin
            if (isAdminRoute(pathname) && userType !== 'ADMIN' && userType !== 'STAFF') {
                return NextResponse.redirect(new URL('/dashboard', request.url));
            }

            // Ruta de staff
            if (isStaffRoute(pathname) && userType !== 'ADMIN' && userType !== 'STAFF') {
                return NextResponse.redirect(new URL('/dashboard', request.url));
            }

            // Ruta de instructor
            if (isInstructorRoute(pathname) && userType !== 'INSTRUCTOR' && userType !== 'ADMIN' && userType !== 'STAFF') {
                return NextResponse.redirect(new URL('/dashboard', request.url));
            }

        } catch (error) {
            console.error('Error validating token:', error);
            const response = NextResponse.redirect(new URL('/login', request.url));
            response.cookies.delete('access_token');
            response.cookies.delete('refresh_token');
            return response;
        }
    }

    // Agregar headers de seguridad
    const response = NextResponse.next();

    // Headers de seguridad
    response.headers.set('X-Frame-Options', 'DENY');
    response.headers.set('X-Content-Type-Options', 'nosniff');
    response.headers.set('X-XSS-Protection', '1; mode=block');
    response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');

    // Content Security Policy (ajustar según necesidades)
    response.headers.set(
        'Content-Security-Policy',
        "default-src 'self'; script-src 'self' 'unsafe-eval' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self'; connect-src 'self' http://localhost:8000 https://api.izipay.pe;"
    );

    return response;
}

/**
 * Configuración de rutas que pasan por el middleware
 */
export const config = {
    matcher: [
        /*
         * Match all request paths except for the ones starting with:
         * - api (API routes)
         * - _next/static (static files)
         * - _next/image (image optimization files)
         * - favicon.ico (favicon file)
         * - public folder
         */
        '/((?!api|_next/static|_next/image|favicon.ico|public).*)',
    ],
};
