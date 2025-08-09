import { useState, useEffect } from "react";
import { Menu, X, Globe } from "lucide-react";

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 navbar-blur ${isScrolled ? 'bg-opacity-95' : ''}`}>
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="text-2xl font-playfair font-bold text-gold cursor-pointer" onClick={() => scrollToSection('home')}>
            Georgian Point
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button onClick={() => scrollToSection('home')} className="text-white hover:text-gold transition-colors duration-300">Home</button>
            <button onClick={() => scrollToSection('about')} className="text-white hover:text-gold transition-colors duration-300">About Us</button>
            <button onClick={() => scrollToSection('menu')} className="text-white hover:text-gold transition-colors duration-300">Menu</button>
            <button onClick={() => scrollToSection('gallery')} className="text-white hover:text-gold transition-colors duration-300">Gallery</button>
            <button onClick={() => scrollToSection('contact')} className="text-white hover:text-gold transition-colors duration-300">Contact Us</button>
            <button className="bg-gold text-dark-bg px-6 py-2 rounded-full hover:bg-yellow-500 transition-colors duration-300 font-medium">
              Reservations
            </button>
          </div>
          
          {/* Language Switcher */}
          <div className="hidden md:flex items-center space-x-2">
            <Globe className="w-4 h-4 text-gold" />
            <select className="bg-transparent text-white border-none outline-none text-sm">
              <option value="en" className="bg-dark-bg">English</option>
              <option value="ge" className="bg-dark-bg">ქართული</option>
            </select>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-white text-2xl"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-4 border-t border-gray-700 pt-4">
            <button onClick={() => scrollToSection('home')} className="block w-full text-left text-white hover:text-gold transition-colors duration-300">Home</button>
            <button onClick={() => scrollToSection('about')} className="block w-full text-left text-white hover:text-gold transition-colors duration-300">About Us</button>
            <button onClick={() => scrollToSection('menu')} className="block w-full text-left text-white hover:text-gold transition-colors duration-300">Menu</button>
            <button onClick={() => scrollToSection('gallery')} className="block w-full text-left text-white hover:text-gold transition-colors duration-300">Gallery</button>
            <button onClick={() => scrollToSection('contact')} className="block w-full text-left text-white hover:text-gold transition-colors duration-300">Contact Us</button>
            <button className="w-full bg-gold text-dark-bg px-6 py-2 rounded-full hover:bg-yellow-500 transition-colors duration-300 font-medium">
              Reservations
            </button>
            <div className="flex items-center space-x-2 pt-2">
              <Globe className="w-4 h-4 text-gold" />
              <select className="bg-transparent text-white border-none outline-none text-sm">
                <option value="en" className="bg-dark-bg">English</option>
                <option value="ge" className="bg-dark-bg">ქართული</option>
              </select>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
