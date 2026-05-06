import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center space-x-2">
            <img
              src="/Logotipo oficial sedim nuevo.png"
              alt="Sedimcorp Logo"
              className="h-14 w-auto object-contain"
            />
            <span
              className={`text-2xl font-bold transition-colors ${
                isScrolled ? 'text-[#2c3c5f]' : 'text-white'
              }`}
            >
              Sedimcorp
            </span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('servicios')}
              className={`transition-colors hover:text-[#4375b9] ${
                isScrolled ? 'text-gray-700' : 'text-white'
              }`}
            >
              Servicios
            </button>
            <button
              onClick={() => scrollToSection('proceso')}
              className={`transition-colors hover:text-[#4375b9] ${
                isScrolled ? 'text-gray-700' : 'text-white'
              }`}
            >
              Proceso
            </button>
            <button
              onClick={() => scrollToSection('nosotros')}
              className={`transition-colors hover:text-[#4375b9] ${
                isScrolled ? 'text-gray-700' : 'text-white'
              }`}
            >
              Nosotros
            </button>
            <button
              onClick={() => scrollToSection('contacto')}
              className="bg-[#4375b9] text-white px-6 py-2.5 rounded-lg hover:bg-[#2c3c5f] transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Contacto
            </button>
          </div>

          <button
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className={isScrolled ? 'text-[#2c3c5f]' : 'text-white'} />
            ) : (
              <Menu className={isScrolled ? 'text-[#2c3c5f]' : 'text-white'} />
            )}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-4 pt-2 pb-4 space-y-2">
            <button
              onClick={() => scrollToSection('servicios')}
              className="block w-full text-left px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
            >
              Servicios
            </button>
            <button
              onClick={() => scrollToSection('proceso')}
              className="block w-full text-left px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
            >
              Proceso
            </button>
            <button
              onClick={() => scrollToSection('nosotros')}
              className="block w-full text-left px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
            >
              Nosotros
            </button>
            <button
              onClick={() => scrollToSection('contacto')}
              className="block w-full text-left px-4 py-3 bg-[#4375b9] text-white rounded-lg hover:bg-[#2c3c5f] transition-colors"
            >
              Contacto
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
