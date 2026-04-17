import Link from 'next/link';
import { Home, Search } from 'lucide-react';

export default function NotFound() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-primary">
            <div className="text-center text-white p-8">
                <div className="text-9xl font-bold mb-4">404</div>
                <h1 className="text-3xl font-bold mb-4">Página no encontrada</h1>
                <p className="text-lg mb-8 opacity-90">
                    Lo sentimos, la página que buscas no existe o ha sido movida.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-6 rounded-lg transition-all duration-200"
                    >
                        <Home className="w-5 h-5" />
                        Ir al inicio
                    </Link>
                    <Link
                        href="/validate"
                        className="inline-flex items-center gap-2 border-2 border-white hover:bg-white hover:text-primary-600 font-semibold py-3 px-6 rounded-lg transition-all duration-200"
                    >
                        <Search className="w-5 h-5" />
                        Validar certificado
                    </Link>
                </div>
            </div>
        </div>
    );
}
