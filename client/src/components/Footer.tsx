import { Twitter, Facebook, Instagram } from "lucide-react";

export default function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="bg-burgundy py-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div className="text-center md:text-left">
            <h3 className="text-3xl font-playfair font-bold text-gold mb-4">Georgian Point</h3>
            <p className="text-gray-200 mb-4">
              Bringing authentic Georgian flavors to Baku with sophisticated dining and warm hospitality.
            </p>
            {/* Social Media */}
            <div className="flex justify-center md:justify-start space-x-4">
              <a href="#" className="text-gold hover:text-yellow-400 transition-colors duration-300">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gold hover:text-yellow-400 transition-colors duration-300">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gold hover:text-yellow-400 transition-colors duration-300">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div className="text-center">
            <h4 className="text-xl font-playfair font-bold text-gold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><button onClick={() => scrollToSection('menu')} className="text-gray-200 hover:text-gold transition-colors duration-300">Menu</button></li>
              <li><button onClick={() => scrollToSection('gallery')} className="text-gray-200 hover:text-gold transition-colors duration-300">Gallery</button></li>
              <li><button onClick={() => scrollToSection('contact')} className="text-gray-200 hover:text-gold transition-colors duration-300">Contact Us</button></li>
              <li><button className="text-gray-200 hover:text-gold transition-colors duration-300">Reservations</button></li>
            </ul>
          </div>
          
          {/* Hours & Location */}
          <div className="text-center md:text-right">
            <h4 className="text-xl font-playfair font-bold text-gold mb-4">Hours & Location</h4>
            <div className="space-y-2 text-gray-200">
              <p>Landau 14, Baku, Azerbaijan</p>
              <p>Daily 12:00 - 01:00</p>
              <p>+994 50 997 06 06</p>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-600 pt-8 text-center">
          <p className="text-gray-300">© 2024 Georgian Point. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
