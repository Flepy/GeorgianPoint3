import { ChevronLeft, ChevronRight, CheckCircle } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function About() {
  const { t } = useLanguage();
  return (
    <section id="about" className="py-20 bg-dark-gray">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Image Section with Navigation arrows */}
          <div className="lg:w-1/2 relative">
            <button className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white text-2xl z-10 hover:text-gold transition-colors">
              <ChevronLeft className="w-8 h-8" />
            </button>
            {/* Modern Georgian restaurant interior with exposed brick and industrial design */}
            <div className="rounded-lg overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                alt="Georgian Point restaurant interior" 
                className="w-full h-auto object-cover" 
              />
            </div>
            <button className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white text-2xl z-10 hover:text-gold transition-colors">
              <ChevronRight className="w-8 h-8" />
            </button>
          </div>
          
          <div className="lg:w-1/2 space-y-6 animate-slideUp">
            <h2 className="text-4xl md:text-5xl font-playfair font-bold text-gold">
              {t('aboutTitle')}
            </h2>
            
            <p className="text-gray-300 text-lg leading-relaxed">
              {t('aboutText1')}
            </p>
            
            <p className="text-gray-300 text-lg leading-relaxed">
              {t('aboutText2')}
            </p>
            
            {/* Features */}
            <div className="grid grid-cols-2 gap-4 pt-6">
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-gold" />
                <span className="text-gray-200">{t('traditionalRecipes')}</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-gold" />
                <span className="text-gray-200">{t('premiumIngredients')}</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-gold" />
                <span className="text-gray-200">{t('elegantAtmosphere')}</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-gold" />
                <span className="text-gray-200">{t('expertChefs')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
