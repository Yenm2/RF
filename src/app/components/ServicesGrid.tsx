import { PaintBucket, Hammer, Building2 } from 'lucide-react';

export function ServicesGrid() {
  const services = [
    {
      icon: Hammer,
      title: 'Tape & Bed Finishing',
      description: 'Expert drywall taping, mudding, and finishing. We deliver smooth, level surfaces ready for paint with attention to every detail.',
      features: ['Level 4 & 5 finishes', 'Corner bead installation', 'Texture matching']
    },
    {
      icon: PaintBucket,
      title: 'Interior Painting',
      description: 'Professional interior painting services for homes and businesses. Clean application, crisp lines, and beautiful results.',
      features: ['Residential & commercial', 'Color consultation', 'Premium paints']
    },
    {
      icon: Building2,
      title: 'Commercial Drywall',
      description: 'Large-scale commercial drywall installation and finishing. Fast turnaround without compromising quality.',
      features: ['New construction', 'Renovations', 'Fire-rated systems']
    }
  ];

  return (
    <section className="bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl text-gray-900 mb-4">Our Services</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive drywall and painting solutions for every project
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service) => (
            <div key={service.title} className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-[#ef4444] rounded-lg flex items-center justify-center mb-6">
                <service.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-gray-900 mb-4">{service.title}</h3>
              <p className="text-gray-600 mb-6">{service.description}</p>
              <ul className="space-y-2">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center text-gray-700">
                    <svg className="w-5 h-5 text-[#ef4444] mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
