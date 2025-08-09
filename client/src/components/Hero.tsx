import { MapPin, Clock, Phone } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Hero() {
  const { t } = useLanguage();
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
          {t('heroTitle')}
        </h1>
        <p className="text-xl md:text-2xl text-white mb-4 font-light text-shadow">
          {t('heroSubtitle')}
        </p>
        <p className="text-lg text-gray-200 mb-8 max-w-2xl mx-auto text-shadow">
          {t('heroDescription')}
        </p>
        
        {/* Contact Info */}
        <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-8 mb-8 text-sm">
          <div className="flex items-center space-x-2">
            <MapPin className="w-4 h-4 text-gold" />
            <span>{t('location')}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Clock className="w-4 h-4 text-gold" />
            <span>{t('hours')}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Phone className="w-4 h-4 text-gold" />
            <span>{t('phone')}</span>
          </div>
        </div>
        
        {/* CTA Buttons */}
        <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-6">
          <button 
            onClick={() => scrollToSection('menu')}
            className="bg-burgundy text-white px-8 py-3 rounded-full hover:bg-red-800 transition-all duration-300 font-medium text-lg hover-scale"
          >
            {t('exploreMenu')}
          </button>
          <button className="border-2 border-gold text-gold px-8 py-3 rounded-full hover:bg-gold hover:text-dark-bg transition-all duration-300 font-medium text-lg hover-scale">
            {t('reservations')}
          </button>
        </div>
      </div>
    </section>
  );
}
