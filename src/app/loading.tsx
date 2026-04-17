export default function Loading() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-primary">
            <div className="text-center text-white">
                <div className="inline-block">
                    <div className="w-16 h-16 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
                </div>
                <p className="mt-4 text-lg">Cargando...</p>
            </div>
        </div>
    );
}
