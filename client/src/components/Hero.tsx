import { MapPin, Clock, Phone } from "lucide-react";

export default function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background restaurant interior with elegant dining setup */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-overlay" 
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1514933651103-005eec06c04b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1920&h=1080')"
        }}
      />
      
      <div className="relative z-10 text-center max-w-4xl mx-auto px-6 animate-fadeIn">
        <h1 className="text-6xl md:text-7xl font-playfair font-bold text-gold mb-6 text-shadow">
          Georgian Point
        </h1>
        <p className="text-xl md:text-2xl text-white mb-4 font-light text-shadow">
          Authentic Georgian Cuisine in the Heart of Baku
        </p>
        <p className="text-lg text-gray-200 mb-8 max-w-2xl mx-auto text-shadow">
          Experience the rich flavors and warm hospitality of Georgia in our sophisticated, dimly-lit restaurant featuring velvet textures and elevated dining
        </p>
        
        {/* Contact Info */}
        <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-8 mb-8 text-sm">
          <div className="flex items-center space-x-2">
            <MapPin className="w-4 h-4 text-gold" />
            <span>Landau 14, Baku, Azerbaijan</span>
          </div>
          <div className="flex items-center space-x-2">
            <Clock className="w-4 h-4 text-gold" />
            <span>Daily 12:00 - 01:00</span>
          </div>
          <div className="flex items-center space-x-2">
            <Phone className="w-4 h-4 text-gold" />
            <span>+994 50 997 06 06</span>
          </div>
        </div>
        
        {/* CTA Buttons */}
        <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-6">
          <button 
            onClick={() => scrollToSection('menu')}
            className="bg-burgundy text-white px-8 py-3 rounded-full hover:bg-red-800 transition-all duration-300 font-medium text-lg hover-scale"
          >
            Explore Our Menu
          </button>
          <button className="border-2 border-gold text-gold px-8 py-3 rounded-full hover:bg-gold hover:text-dark-bg transition-all duration-300 font-medium text-lg hover-scale">
            Reservations
          </button>
        </div>
      </div>
    </section>
  );
}
