import { Menu, X } from 'lucide-react';
import { useState } from 'react';

interface NavigationProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

function Navigation({ activeSection, setActiveSection }: NavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
      setIsMenuOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 via-orange-400 to-amber-600 rounded-full flex items-center justify-center">
              <span className="text-white text-xl font-bold">P</span>
            </div>
            <span className="text-2xl font-bold text-amber-700">PalmPrint</span>
          </div>

          <div className="hidden md:flex space-x-8">
            <button
              onClick={() => scrollToSection('home')}
              className={`transition-colors ${
                activeSection === 'home' ? 'text-amber-600' : 'text-gray-700 hover:text-amber-600'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className={`transition-colors ${
                activeSection === 'about' ? 'text-amber-600' : 'text-gray-700 hover:text-amber-600'
              }`}
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('impact')}
              className={`transition-colors ${
                activeSection === 'impact' ? 'text-amber-600' : 'text-gray-700 hover:text-amber-600'
              }`}
            >
              Impact
            </button>
            <button
              onClick={() => scrollToSection('team')}
              className={`transition-colors ${
                activeSection === 'team' ? 'text-amber-600' : 'text-gray-700 hover:text-amber-600'
              }`}
            >
              Team
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className={`transition-colors ${
                activeSection === 'contact' ? 'text-amber-600' : 'text-gray-700 hover:text-amber-600'
              }`}
            >
              Contact
            </button>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-gray-700 hover:text-amber-600"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-4 py-2 space-y-2">
            <button
              onClick={() => scrollToSection('home')}
              className="block w-full text-left py-2 text-gray-700 hover:text-amber-600"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="block w-full text-left py-2 text-gray-700 hover:text-amber-600"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('impact')}
              className="block w-full text-left py-2 text-gray-700 hover:text-amber-600"
            >
              Impact
            </button>
            <button
              onClick={() => scrollToSection('team')}
              className="block w-full text-left py-2 text-gray-700 hover:text-amber-600"
            >
              Team
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="block w-full text-left py-2 text-gray-700 hover:text-amber-600"
            >
              Contact
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navigation;
