import { Award, DollarSign, MapPin } from 'lucide-react';

export function TrustBar() {
  const features = [
    {
      icon: Award,
      title: 'Experienced Crew',
      description: 'Years of expertise in drywall finishing'
    },
    {
      icon: DollarSign,
      title: 'Competitive Pricing',
      description: 'Quality work at fair rates'
    },
    {
      icon: MapPin,
      title: 'Serving Dallas, Fort Worth & Irving',
      description: 'Local and reliable'
    }
  ];

  return (
    <section className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div key={feature.title} className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-[#991b1b] rounded-lg flex items-center justify-center">
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-gray-900 mb-1">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
