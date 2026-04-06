import { CheckCircle2 } from 'lucide-react';

interface ContractorSectionProps {
  onRequestClick?: () => void;
}

export function ContractorSection({ onRequestClick }: ContractorSectionProps) {
  const benefits = [
    'Stick to project schedules and deadlines',
    'Leave every job site clean and organized',
    'Reliable communication and updates',
    'Licensed and insured crew',
    'Competitive sub-contractor rates',
    'Available for rush jobs'
  ];

  return (
    <section className="bg-[#991b1b] text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl mb-6">
              Need a reliable sub-contractor?
            </h2>
            <p className="text-xl text-red-100 mb-8">
              We stick to schedules and leave every job site clean.
              Partner with a crew that general contractors trust across DFW.
            </p>
            <button
              onClick={onRequestClick}
              className="inline-flex items-center justify-center px-8 py-4 bg-[#ef4444] hover:bg-[#dc2626] transition-colors rounded-lg shadow-lg"
            >
              Request Contractor Pricing
            </button>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20">
            <h3 className="text-xl mb-6">Why Contractors Choose Us:</h3>
            <ul className="space-y-4">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#ef4444] flex-shrink-0 mt-0.5" />
                  <span className="text-red-50">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
