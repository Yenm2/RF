import { Hero } from './Hero';
import { TrustBar } from './TrustBar';
import { ServicesGrid } from './ServicesGrid';
import { Testimonials } from './Testimonials';
import { ContractorSection } from './ContractorSection';

interface HomePageProps {
  onRequestClick?: () => void;
}

export function HomePage({ onRequestClick }: HomePageProps) {
  return (
    <>
      <Hero onRequestClick={onRequestClick} />
      <TrustBar />
      <ServicesGrid />
      <Testimonials />
      <ContractorSection onRequestClick={onRequestClick} />
    </>
  );
}
