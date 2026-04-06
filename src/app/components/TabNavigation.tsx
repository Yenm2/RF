import { useState } from 'react';
import { ContactForm } from './ContactForm';
import { PortfolioGallery } from './PortfolioGallery';

export function TabNavigation() {
  const [activeTab, setActiveTab] = useState<'request' | 'projects'>('request');

  return (
    <section className="bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center mb-8">
          <div className="inline-flex rounded-xl bg-white p-1 shadow-lg">
            <button
              onClick={() => setActiveTab('request')}
              className={`px-8 py-4 rounded-lg transition-all ${
                activeTab === 'request'
                  ? 'bg-[#dc2626] text-white shadow-md'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Request Estimate
            </button>
            <button
              onClick={() => setActiveTab('projects')}
              className={`px-8 py-4 rounded-lg transition-all ${
                activeTab === 'projects'
                  ? 'bg-[#dc2626] text-white shadow-md'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Our Projects
            </button>
          </div>
        </div>

        <div className="transition-opacity duration-300">
          {activeTab === 'request' ? <ContactForm /> : <PortfolioGallery />}
        </div>
      </div>
    </section>
  );
}
