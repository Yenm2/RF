import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HomePage } from './components/HomePage';
import { ProjectsPage } from './components/ProjectsPage';
import { RequestPage } from './components/RequestPage';
import { Footer } from './components/Footer';

export default function App() {
  const [currentSection, setCurrentSection] = useState<'home' | 'projects' | 'request'>('home');

  return (
    <div className="min-h-screen bg-white">
      <Navbar currentSection={currentSection} onNavigate={setCurrentSection} />

      {currentSection === 'home' && <HomePage onRequestClick={() => setCurrentSection('request')} />}
      {currentSection === 'projects' && <ProjectsPage />}
      {currentSection === 'request' && <RequestPage />}

      <Footer />
    </div>
  );
}