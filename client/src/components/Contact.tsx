import { MapPin, Clock, Phone, Map } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Contact() {
  const { t } = useLanguage();
  const contactInfo = [
    {
      icon: <MapPin className="w-6 h-6 text-white" />,
      title: t('locationTitle'),
      content: t('location')
    },
    {
      icon: <Clock className="w-6 h-6 text-white" />,
      title: t('aboutUsTitle'),
      content: t('hours')
    },
    {
      icon: <Phone className="w-6 h-6 text-white" />,
      title: t('contactUsTitle'),
      content: t('phone')
    }
  ];

  return (
    <section id="contact" className="py-20 bg-dark-bg">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-gold mb-4">{t('contactTitle')}</h2>
          <p className="text-gray-300 text-xl max-w-2xl mx-auto">
            {t('contactSubtitle')}
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {contactInfo.map((info, index) => (
            <div key={index} className="text-center p-8 bg-dark-gray rounded-lg hover-scale">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-burgundy rounded-full mb-6">
                {info.icon}
              </div>
              <h3 className="text-2xl font-playfair font-bold text-gold mb-4">{info.title}</h3>
              <p className="text-gray-300 text-lg">{info.content}</p>
            </div>
          ))}
        </div>
        
        {/* Map Placeholder */}
        <div className="bg-dark-gray rounded-lg p-8 text-center">
          <Map className="w-16 h-16 text-gold mx-auto mb-4" />
          <h3 className="text-2xl font-playfair font-bold text-gold mb-4">{t('findUs')}</h3>
          <p className="text-gray-300 mb-6">{t('findUsDesc')}</p>
          <button className="bg-gold text-dark-bg px-8 py-3 rounded-full hover:bg-yellow-500 transition-colors duration-300 font-medium hover-scale">
            {t('getDirections')}
          </button>
        </div>
      </div>
    </section>
  );
}
