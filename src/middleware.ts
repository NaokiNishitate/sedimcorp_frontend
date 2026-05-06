import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Rutas que requieren autenticación
const protectedRoutes = [
    '/dashboard',
    '/admin',
    '/profile',
    '/certificates',
    '/payments',
    '/settings',
];

// Rutas estáticas
const staticRoutes = [
    '/_next',
    '/favicon.ico',
    '/images',
    '/fonts',
    '/api',
];

export function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    // 1. Permitir rutas estáticas
    if (staticRoutes.some(route => pathname.startsWith(route))) {
        return NextResponse.next();
    }

    // 2. Obtener token de las cookies
    const accessToken = request.cookies.get('access_token')?.value;

    // 3. Verificar si la ruta es protegida
    const isProtected = protectedRoutes.some(route => pathname.startsWith(route));

    // 4. Si es protegida y no hay token, al login
    if (isProtected && !accessToken) {
        const loginUrl = new URL('/login', request.url);
        loginUrl.searchParams.set('redirect', pathname);
        return NextResponse.redirect(loginUrl);
    }

    // 5. Agregar headers de seguridad básicos
    const response = NextResponse.next();
    response.headers.set('X-Frame-Options', 'DENY');
    response.headers.set('X-Content-Type-Options', 'nosniff');
    return response;
}

export const config = {
    matcher: ['/((?!api|_next/static|_next/image|favicon.ico|public).*)'],
};
