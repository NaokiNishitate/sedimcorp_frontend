import { useEffect, useRef, useState } from 'react';
import { Search, Palette, Code, CheckCircle } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: Search,
    title: 'Análisis',
    description:
      'Estudiamos tus necesidades y objetivos para diseñar la mejor solución tecnológica.',
  },
  {
    number: '02',
    icon: Palette,
    title: 'Diseño',
    description:
      'Creamos prototipos y diseños enfocados en la experiencia del usuario y tus objetivos.',
  },
  {
    number: '03',
    icon: Code,
    title: 'Desarrollo',
    description:
      'Construimos tu solución con las mejores prácticas y tecnologías más modernas.',
  },
  {
    number: '04',
    icon: CheckCircle,
    title: 'Entrega',
    description:
      'Desplegamos, probamos y te acompañamos en el lanzamiento de tu proyecto.',
  },
];

function ProcessStep({
  step,
  index,
  isLast,
}: {
  step: (typeof steps)[0];
  index: number;
  isLast: boolean;
}) {
  const [isVisible, setIsVisible] = useState(false);
  const stepRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), index * 150);
        }
      },
      { threshold: 0.1 }
    );

    if (stepRef.current) {
      observer.observe(stepRef.current);
    }

    return () => {
      if (stepRef.current) {
        observer.unobserve(stepRef.current);
      }
    };
  }, [index]);

  const Icon = step.icon;

  return (
    <div ref={stepRef} className="relative flex-1">
      <div
        className={`transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="relative">
          <div className="flex flex-col items-center text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-[#2c3c5f] to-[#4375b9] rounded-2xl flex items-center justify-center mb-6 shadow-xl transform hover:scale-110 transition-transform duration-300">
              <Icon className="w-10 h-10 text-white" />
            </div>

            <div className="absolute -top-4 -right-4 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg border-2 border-[#4375b9]">
              <span className="text-[#2c3c5f] font-bold text-lg">
                {step.number}
              </span>
            </div>

            <h3 className="text-2xl font-bold text-[#2c3c5f] mb-3">
              {step.title}
            </h3>
            <p className="text-gray-600 leading-relaxed">{step.description}</p>
          </div>
        </div>
      </div>

      {!isLast && (
        <div className="hidden lg:block absolute top-10 left-[60%] w-[80%] h-1">
          <div className="relative w-full h-full">
            <div className="absolute inset-0 bg-gray-200 rounded-full"></div>
            <div
              className={`absolute inset-0 bg-gradient-to-r from-[#2c3c5f] to-[#4375b9] rounded-full transition-all duration-1000 ${
                isVisible ? 'scale-x-100' : 'scale-x-0'
              } origin-left`}
            ></div>
          </div>
        </div>
      )}
    </div>
  );
}

export function Process() {
  return (
    <section id="proceso" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-[#4375b9] font-semibold text-sm uppercase tracking-wider mb-2 block">
            Nuestro Proceso
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#2c3c5f] mb-4">
            Cómo trabajamos
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#2c3c5f] to-[#4375b9] mx-auto rounded-full"></div>
          <p className="mt-6 text-xl text-gray-600 max-w-3xl mx-auto">
            Un proceso estructurado y transparente que garantiza resultados
            excepcionales
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 lg:gap-8">
          {steps.map((step, index) => (
            <ProcessStep
              key={index}
              step={step}
              index={index}
              isLast={index === steps.length - 1}
            />
          ))}
        </div>

        <div className="mt-20 bg-[#F5F7FA] rounded-3xl p-12">
          <div className="text-center max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold text-[#2c3c5f] mb-4">
              Metodología ágil y colaborativa
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Trabajamos en sprints iterativos, manteniéndote informado en cada
              etapa del desarrollo. Tu feedback es fundamental para crear la
              solución perfecta.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
