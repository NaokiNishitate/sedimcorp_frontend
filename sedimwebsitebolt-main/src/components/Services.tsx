import { useEffect, useRef, useState } from 'react';
import {
  Monitor,
  Cloud,
  Lightbulb,
  Rocket,
  Smartphone,
  Database,
  BookOpen,
} from 'lucide-react';

const services = [
  {
    icon: Monitor,
    title: 'Desarrollo Web & Mobile',
    description:
      'Aplicaciones web y móviles modernas, escalables y optimizadas para ofrecer la mejor experiencia de usuario.',
  },
  {
    icon: Cloud,
    title: 'Soluciones Cloud',
    description:
      'Infraestructura cloud robusta y segura que se adapta a las necesidades de tu negocio con alta disponibilidad.',
  },
  {
    icon: Lightbulb,
    title: 'Consultoría IT',
    description:
      'Asesoramiento estratégico en tecnología para optimizar procesos y maximizar el retorno de inversión.',
  },
  {
    icon: Rocket,
    title: 'Transformación Digital',
    description:
      'Modernizamos tu negocio con soluciones innovadoras que impulsan el crecimiento y la eficiencia operativa.',
  },
  {
    icon: BookOpen,
    title: 'Capacitaciones Empresariales',
    description:
      'Programas de capacitación especializados para desarrollar habilidades técnicas en tu equipo y maximizar productividad.',
  },
];

function ServiceCard({
  service,
  index,
}: {
  service: (typeof services)[0];
  index: number;
}) {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), index * 100);
        }
      },
      { threshold: 0.1 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => {
      if (cardRef.current) {
        observer.unobserve(cardRef.current);
      }
    };
  }, [index]);

  const Icon = service.icon;

  return (
    <div
      ref={cardRef}
      className={`group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-[#4375b9] transform hover:-translate-y-2 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      <div className="w-16 h-16 bg-gradient-to-br from-[#2c3c5f] to-[#4375b9] rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
        <Icon className="w-8 h-8 text-white" />
      </div>
      <h3 className="text-2xl font-bold text-[#2c3c5f] mb-4">
        {service.title}
      </h3>
      <p className="text-gray-600 leading-relaxed">{service.description}</p>
    </div>
  );
}

export function Services() {
  return (
    <section id="servicios" className="py-24 bg-[#F5F7FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block">
            <span className="text-[#4375b9] font-semibold text-sm uppercase tracking-wider mb-2 block">
              Nuestros Servicios
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#2c3c5f] mb-4">
              Soluciones tecnológicas integrales
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-[#2c3c5f] to-[#4375b9] mx-auto rounded-full"></div>
          </div>
          <p className="mt-6 text-xl text-gray-600 max-w-3xl mx-auto">
            Ofrecemos servicios de desarrollo y consultoría especializados para
            llevar tu negocio al siguiente nivel
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} service={service} index={index} />
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-br from-[#2c3c5f] to-[#4375b9] rounded-3xl p-12 text-white shadow-2xl">
          <div className="grid md:grid-cols-3 gap-8 items-center">
            <div className="flex items-center space-x-4">
              <Smartphone className="w-12 h-12" />
              <div>
                <div className="text-2xl font-bold">Responsive</div>
                <div className="text-blue-200">Todas las plataformas</div>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Database className="w-12 h-12" />
              <div>
                <div className="text-2xl font-bold">Escalable</div>
                <div className="text-blue-200">Crece con tu negocio</div>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Rocket className="w-12 h-12" />
              <div>
                <div className="text-2xl font-bold">Rápido</div>
                <div className="text-blue-200">Optimizado al máximo</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
