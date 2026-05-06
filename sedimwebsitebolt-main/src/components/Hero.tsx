import { ArrowRight, Sparkles } from 'lucide-react';
import { Navbar } from './Navbar';

export function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#2c3c5f] via-[#3a4d6f] to-[#4375b9] overflow-hidden">
      <Navbar />

      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="grid"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="white"
                strokeWidth="0.5"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="absolute top-20 right-10 w-64 h-64 bg-[#4375b9] rounded-full blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-[#2c3c5f] rounded-full blur-3xl opacity-20 animate-pulse"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 flex items-center min-h-screen">
        <div className="grid lg:grid-cols-2 gap-12 items-center w-full">
          <div className="text-white space-y-8 animate-fade-in">
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
              <Sparkles className="w-4 h-4 text-[#4375b9]" />
              <span className="text-sm font-medium">Innovación Digital</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              Transformamos ideas en{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-blue-200">
                soluciones digitales
              </span>
            </h1>

            <p className="text-xl text-blue-100 leading-relaxed max-w-2xl">
              Desarrollamos software de alta calidad que impulsa el crecimiento
              de tu negocio. Desde aplicaciones web hasta soluciones cloud
              empresariales.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                onClick={() => scrollToSection('contacto')}
                className="group bg-white text-[#2c3c5f] px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-all duration-300 shadow-2xl hover:shadow-white/20 flex items-center justify-center space-x-2"
              >
                <span>Hablemos de tu proyecto</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => scrollToSection('servicios')}
                className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
              >
                Ver nuestros servicios
              </button>
            </div>

            <div className="flex items-center space-x-8 pt-8">
              <div>
                <div className="text-3xl font-bold">100+</div>
                <div className="text-blue-200 text-sm">Proyectos</div>
              </div>
              <div className="w-px h-12 bg-white/20"></div>
              <div>
                <div className="text-3xl font-bold">10+</div>
                <div className="text-blue-200 text-sm">Años</div>
              </div>
              <div className="w-px h-12 bg-white/20"></div>
              <div>
                <div className="text-3xl font-bold">99%</div>
                <div className="text-blue-200 text-sm">Satisfacción</div>
              </div>
            </div>
          </div>

          <div className="hidden lg:block relative">
            <div className="relative w-full h-[500px]">
              <svg
                viewBox="0 0 400 400"
                className="w-full h-full"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#4375b9" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#2c3c5f" stopOpacity="0.9" />
                  </linearGradient>
                </defs>

                <circle cx="200" cy="200" r="150" fill="url(#gradient1)" opacity="0.2" />
                <circle cx="200" cy="200" r="120" fill="url(#gradient1)" opacity="0.3" />
                <circle cx="200" cy="200" r="90" fill="url(#gradient1)" opacity="0.4" />

                <rect x="120" y="120" width="160" height="160" rx="20" fill="white" opacity="0.1" />
                <rect x="140" y="140" width="120" height="120" rx="15" fill="white" opacity="0.2" />

                <path d="M 100 200 Q 200 100 300 200 T 500 200" stroke="white" strokeWidth="2" fill="none" opacity="0.3" />
                <path d="M 200 100 Q 300 200 200 300 T 200 500" stroke="white" strokeWidth="2" fill="none" opacity="0.3" />

                <circle cx="150" cy="150" r="8" fill="white" opacity="0.8" />
                <circle cx="250" cy="150" r="8" fill="white" opacity="0.8" />
                <circle cx="200" cy="250" r="8" fill="white" opacity="0.8" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent"></div>
    </div>
  );
}
