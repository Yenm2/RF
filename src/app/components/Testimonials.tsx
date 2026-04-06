import { Star } from 'lucide-react';

export function Testimonials() {
  const testimonials = [
    {
      name: 'Mike Rodriguez',
      role: 'General Contractor',
      company: 'Rodriguez Construction',
      text: 'Rojas Finishes has been my go-to crew for the past 3 years. They always deliver on time and their work is top-notch. Clean, professional, and reliable.',
      rating: 5
    },
    {
      name: 'Sarah Johnson',
      role: 'Homeowner',
      company: 'Dallas, TX',
      text: 'We hired Rojas Finishes for our home remodel. The quality of their tape and bed work was exceptional. Our walls were perfectly smooth and ready for paint.',
      rating: 5
    },
    {
      name: 'David Chen',
      role: 'Project Manager',
      company: 'DFW Build Group',
      text: 'Professional crew that respects schedules. They arrive on time, work efficiently, and leave the site clean. Highly recommend for commercial projects.',
      rating: 5
    },
    {
      name: 'Jessica Martinez',
      role: 'Homeowner',
      company: 'Fort Worth, TX',
      text: 'The interior painting service exceeded our expectations. Attention to detail, clean lines, and beautiful finish. Our home looks brand new!',
      rating: 5
    }
  ];

  return (
    <section className="bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl text-gray-900 mb-4">What Our Clients Say</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Trusted by contractors and homeowners across the DFW area
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow">
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#ef4444] text-[#ef4444]" />
                ))}
              </div>
              <p className="text-gray-700 mb-6 italic">"{testimonial.text}"</p>
              <div className="border-t pt-4">
                <div className="text-gray-900">{testimonial.name}</div>
                <div className="text-gray-600 text-sm">{testimonial.role}</div>
                <div className="text-[#991b1b] text-sm">{testimonial.company}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
