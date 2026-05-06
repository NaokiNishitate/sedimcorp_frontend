import { useEffect, useRef, useState } from 'react';
import { Award, Users, TrendingUp, Shield, Zap, Heart } from 'lucide-react';

const metrics = [
  {
    icon: Award,
    value: '100+',
    label: 'Proyectos Completados',
    description: 'Experiencia probada en diversos sectores',
  },
  {
    icon: Users,
    value: '10+',
    label: 'Años de Experiencia',
    description: 'Construyendo soluciones de calidad',
  },
  {
    icon: TrendingUp,
    value: '99%',
    label: 'Satisfacción del Cliente',
    description: 'Clientes felices que confían en nosotros',
  },
];

const features = [
  {
    icon: Shield,
    title: 'Seguridad Garantizada',
    description: 'Implementamos las mejores prácticas de seguridad en cada proyecto',
  },
  {
    icon: Zap,
    title: 'Desarrollo Ágil',
    description: 'Entregas rápidas sin comprometer la calidad del código',
  },
  {
    icon: Heart,
    title: 'Soporte Continuo',
    description: 'Acompañamiento post-lanzamiento y mantenimiento',
  },
];

function MetricCard({
  metric,
  index,
}: {
  metric: (typeof metrics)[0];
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

  const Icon = metric.icon;

  return (
    <div
      ref={cardRef}
      className={`text-center transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-[#2c3c5f]/10 to-[#4375b9]/10 rounded-full mb-6">
        <Icon className="w-10 h-10 text-[#4375b9]" />
      </div>
      <div className="text-5xl font-bold text-[#2c3c5f] mb-2">
        {metric.value}
      </div>
      <div className="text-xl font-semibold text-gray-800 mb-2">
        {metric.label}
      </div>
      <p className="text-gray-600">{metric.description}</p>
    </div>
  );
}

function FeatureCard({
  feature,
  index,
}: {
  feature: (typeof features)[0];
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

  const Icon = feature.icon;

  return (
    <div
      ref={cardRef}
      className={`bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 border border-gray-100 ${
        isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
      }`}
    >
      <div className="flex items-start space-x-4">
        <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-[#2c3c5f] to-[#4375b9] rounded-lg flex items-center justify-center">
          <Icon className="w-6 h-6 text-white" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-[#2c3c5f] mb-2">
            {feature.title}
          </h3>
          <p className="text-gray-600">{feature.description}</p>
        </div>
      </div>
    </div>
  );
}

export function WhyChooseUs() {
  return (
    <section id="nosotros" className="py-24 bg-[#F5F7FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-[#4375b9] font-semibold text-sm uppercase tracking-wider mb-2 block">
            Por Qué Elegirnos
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#2c3c5f] mb-4">
            Experiencia que genera resultados
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#2c3c5f] to-[#4375b9] mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-12 mb-20">
          {metrics.map((metric, index) => (
            <MetricCard key={index} metric={metric} index={index} />
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard key={index} feature={feature} index={index} />
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-br from-[#2c3c5f] to-[#4375b9] rounded-3xl p-12 text-white text-center shadow-2xl">
          <h3 className="text-3xl font-bold mb-4">
            ¿Listo para transformar tu negocio?
          </h3>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Únete a las empresas que ya confían en nosotros para impulsar su
            transformación digital
          </p>
          <button
            onClick={() => {
              const element = document.getElementById('contacto');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="bg-white text-[#2c3c5f] px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-all duration-300 shadow-xl inline-block"
          >
            Comenzar mi proyecto
          </button>
        </div>
      </div>
    </section>
  );
}
