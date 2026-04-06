import { useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';

interface NavbarProps {
  currentSection: 'home' | 'projects' | 'request';
  onNavigate: (section: 'home' | 'projects' | 'request') => void;
}

export function Navbar({ currentSection, onNavigate }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { id: 'home' as const, label: 'Home' },
    { id: 'projects' as const, label: 'Projects' },
    { id: 'request' as const, label: 'Request Estimate' }
  ];

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center">
            <h1 className="text-2xl text-[#991b1b] cursor-pointer" onClick={() => onNavigate('home')}>
              Rojas Finishes
            </h1>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`transition-colors ${
                  currentSection === item.id
                    ? 'text-[#991b1b]'
                    : 'text-gray-600 hover:text-[#991b1b]'
                }`}
              >
                {item.label}
              </button>
            ))}
            <a
              href="tel:4694385627"
              className="flex items-center gap-2 bg-[#ef4444] hover:bg-[#dc2626] text-white px-6 py-3 rounded-lg transition-colors"
            >
              <Phone className="w-4 h-4" />
              (469) 438-5627
            </a>
          </div>

          <button
            className="md:hidden text-gray-600"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-4 py-4 space-y-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  setIsMenuOpen(false);
                }}
                className={`block w-full text-left py-2 transition-colors ${
                  currentSection === item.id
                    ? 'text-[#991b1b]'
                    : 'text-gray-600'
                }`}
              >
                {item.label}
              </button>
            ))}
            <a
              href="tel:4694385627"
              className="flex items-center justify-center gap-2 bg-[#ef4444] text-white px-6 py-3 rounded-lg w-full"
            >
              <Phone className="w-4 h-4" />
              (469) 438-5627
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
