import { Phone } from 'lucide-react';

interface HeroProps {
  onRequestClick?: () => void;
}

export function Hero({ onRequestClick }: HeroProps) {
  return (
    <section className="relative bg-[#991b1b] text-white overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <img
          src="https://images.unsplash.com/photo-1616179283726-e96f7aa16a56?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxwcm9mZXNzaW9uYWwlMjBkcnl3YWxsJTIwY29uc3RydWN0aW9uJTIwd29ya2VyfGVufDF8fHx8MTc3NTQ0MzcyN3ww&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Construction background"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
        <div className="max-w-3xl">
          <h1 className="text-4xl sm:text-5xl md:text-6xl tracking-tight mb-6">
            Dependable Tape & Bed Crew in DFW
          </h1>
          <p className="text-xl sm:text-2xl text-red-100 mb-8 leading-relaxed">
            Fast production and clean professional finishes for residential & commercial projects.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={onRequestClick}
              className="inline-flex items-center justify-center px-8 py-4 bg-[#ef4444] hover:bg-[#dc2626] transition-colors rounded-lg shadow-lg"
            >
              Get a Free Estimate
            </button>
            <a
              href="tel:4694385627"
              className="inline-flex items-center justify-center px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 transition-colors rounded-lg"
            >
              <Phone className="w-5 h-5 mr-2" />
              (469) 438-5627
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
