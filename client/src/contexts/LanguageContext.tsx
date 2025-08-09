import { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'ru' | 'az';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    // Navigation
    home: 'Home',
    aboutUs: 'About Us',
    menu: 'Menu',
    gallery: 'Gallery',
    contactUs: 'Contact Us',
    reservations: 'Reservations',
    
    // Hero Section
    heroTitle: 'Georgian Point',
    heroSubtitle: 'Authentic Georgian Cuisine in the Heart of Baku',
    heroDescription: 'Experience the rich flavors and warm hospitality of Georgia in our sophisticated, dimly-lit restaurant featuring velvet textures and elevated dining',
    exploreMenu: 'Explore Our Menu',
    
    // Contact Info
    location: 'Landau 14, Baku, Azerbaijan',
    hours: 'Daily 12:00 - 01:00',
    phone: '+994 51 700 70 75',
    
    // About Section
    aboutTitle: 'A Taste of Georgia in Baku',
    aboutText1: 'Georgian Point brings you the authentic flavors of Georgian cuisine in a sophisticated, warm atmosphere. Our dimly-lit dining room features rich velvet textures, exposed brick accents, and an elevated sense of style that creates the perfect backdrop for an unforgettable dining experience.',
    aboutText2: 'From traditional khinkali and khachapuri to premium wines and spirits, every dish is crafted with attention to detail and respect for Georgian culinary traditions.',
    
    // Features
    traditionalRecipes: 'Traditional Recipes',
    premiumIngredients: 'Premium Ingredients',
    elegantAtmosphere: 'Elegant Atmosphere',
    expertChefs: 'Expert Chefs',
    
    // Menu Section
    menuTitle: 'Our Signature Menu',
    menuSubtitle: 'Discover the rich culinary heritage of Georgia through our carefully crafted dishes',
    traditionalMains: 'Traditional Mains',
    traditionalMainsDesc: 'Authentic Georgian dishes including khachapuri, khinkali, and mtsvadi',
    premiumWines: 'Premium Wines',
    premiumWinesDesc: 'Curated selection of Georgian wines and international vintages',
    desserts: 'Desserts & More',
    dessertsDesc: 'Traditional sweets and contemporary creations',
    viewFullMenu: 'View Full Menu',
    
    // Gallery Section
    galleryTitle: 'Gallery',
    gallerySubtitle: 'Experience the atmosphere and cuisine that awaits you',
    
    // Contact Section
    contactTitle: 'Contact Us',
    contactSubtitle: 'Ready to experience authentic Georgian cuisine? Get in touch with us',
    locationTitle: 'Location',
    aboutUsTitle: 'About Us',
    contactUsTitle: 'Contact Us',
    findUs: 'Find Us',
    findUsDesc: 'Located in the heart of Baku, easily accessible by public transport',
    getDirections: 'Get Directions',
    
    // Footer
    footerDesc: 'Bringing authentic Georgian flavors to Baku with sophisticated dining and warm hospitality.',
    quickLinks: 'Quick Links',
    hoursLocation: 'Hours & Location',
    copyright: '© 2024 Georgian Point. All rights reserved.'
  },
  ru: {
    // Navigation
    home: 'Главная',
    aboutUs: 'О нас',
    menu: 'Меню',
    gallery: 'Галерея',
    contactUs: 'Контакты',
    reservations: 'Бронирование',
    
    // Hero Section
    heroTitle: 'Georgian Point',
    heroSubtitle: 'Аутентичная грузинская кухня в сердце Баку',
    heroDescription: 'Откройте для себя богатые вкусы и теплое гостеприимство Грузии в нашем изысканном ресторане с приглушенным освещением, бархатными текстурами и возвышенной атмосферой',
    exploreMenu: 'Посмотреть меню',
    
    // Contact Info
    location: 'Ландау 14, Баку, Азербайджан',
    hours: 'Ежедневно 12:00 - 01:00',
    phone: '+994 51 700 70 75',
    
    // About Section
    aboutTitle: 'Вкус Грузии в Баку',
    aboutText1: 'Georgian Point предлагает вам аутентичные вкусы грузинской кухни в изысканной, теплой атмосфере. Наш зал с приглушенным освещением отличается богатыми бархатными текстурами, акцентами из открытого кирпича и возвышенным чувством стиля, которое создает идеальную обстановку для незабываемого ужина.',
    aboutText2: 'От традиционных хинкали и хачапури до премиальных вин и спиртных напитков - каждое блюдо готовится с вниманием к деталям и уважением к грузинским кулинарным традициям.',
    
    // Features
    traditionalRecipes: 'Традиционные рецепты',
    premiumIngredients: 'Премиальные ингредиенты',
    elegantAtmosphere: 'Элегантная атмосфера',
    expertChefs: 'Опытные повара',
    
    // Menu Section
    menuTitle: 'Наше фирменное меню',
    menuSubtitle: 'Откройте богатое кулинарное наследие Грузии через наши тщательно приготовленные блюда',
    traditionalMains: 'Традиционные блюда',
    traditionalMainsDesc: 'Аутентичные грузинские блюда включая хачапури, хинкали и мцвади',
    premiumWines: 'Премиальные вина',
    premiumWinesDesc: 'Отобранная коллекция грузинских вин и международных марок',
    desserts: 'Десерты и многое другое',
    dessertsDesc: 'Традиционные сладости и современные творения',
    viewFullMenu: 'Посмотреть полное меню',
    
    // Gallery Section
    galleryTitle: 'Галерея',
    gallerySubtitle: 'Почувствуйте атмосферу и кухню, которая вас ждет',
    
    // Contact Section
    contactTitle: 'Связаться с нами',
    contactSubtitle: 'Готовы попробовать аутентичную грузинскую кухню? Свяжитесь с нами',
    locationTitle: 'Адрес',
    aboutUsTitle: 'О нас',
    contactUsTitle: 'Контакты',
    findUs: 'Как нас найти',
    findUsDesc: 'Расположены в центре Баку, легко добраться на общественном транспорте',
    getDirections: 'Построить маршрут',
    
    // Footer
    footerDesc: 'Привносим аутентичные грузинские вкусы в Баку с изысканным ужином и теплым гостеприимством.',
    quickLinks: 'Быстрые ссылки',
    hoursLocation: 'Время работы и адрес',
    copyright: '© 2024 Georgian Point. Все права защищены.'
  },
  az: {
    // Navigation
    home: 'Əsas səhifə',
    aboutUs: 'Haqqımızda',
    menu: 'Menyu',
    gallery: 'Qalereya',
    contactUs: 'Əlaqə',
    reservations: 'Rezervasiya',
    
    // Hero Section
    heroTitle: 'Georgian Point',
    heroSubtitle: 'Bakının mərkəzində orijinal Gürcü mətbəxi',
    heroDescription: 'Tünd işıqlandırılmış, qadife teksturalı və yüksək səviyyəli yeməkxanamızda Gürcüstanın zəngin dadlarını və isti qonaqpərvərliyini yaşayın',
    exploreMenu: 'Menyumuzu kəşf edin',
    
    // Contact Info
    location: 'Landau 14, Bakı, Azərbaycan',
    hours: 'Hər gün 12:00 - 01:00',
    phone: '+994 51 700 70 75',
    
    // About Section
    aboutTitle: 'Bakıda Gürcüstan dadı',
    aboutText1: 'Georgian Point sizə mürəkkəb, isti atmosferdə orijinal Gürcü mətbəxi dadlarını təqdim edir. Tünd işıqlı yeməkxanamız zəngin qadife teksturaları, açıq kərpic vurğuları və unudulmaz yemək təcrübəsi üçün mükəmməl fon yaradan yüksək üslub hissi ilə səciyyələnir.',
    aboutText2: 'Ənənəvi xinqali və xaçapuridən premium şərablar və spirtli içkilərə qədər, hər yemək diqqətlə və Gürcü kulinar ənənələrinə hörmətlə hazırlanır.',
    
    // Features
    traditionalRecipes: 'Ənənəvi reseptlər',
    premiumIngredients: 'Premium məhsullar',
    elegantAtmosphere: 'Zərif atmosfer',
    expertChefs: 'Mütəxəssis aşpazlar',
    
    // Menu Section
    menuTitle: 'Bizim imza menyumuz',
    menuSubtitle: 'Diqqətlə hazırlanmış yeməklərimiz vasitəsilə Gürcüstanın zəngin kulinar irsini kəşf edin',
    traditionalMains: 'Ənənəvi yeməklər',
    traditionalMainsDesc: 'Xaçapuri, xinqali və msvadi daxil olmaqla orijinal Gürcü yeməkləri',
    premiumWines: 'Premium şərablar',
    premiumWinesDesc: 'Gürcü şərabları və beynəlxalq brendlərin seçilmiş kolleksiyası',
    desserts: 'Desertlər və daha çox',
    dessertsDesc: 'Ənənəvi şirniyyatlar və müasir yaradılışlar',
    viewFullMenu: 'Tam menyunu görün',
    
    // Gallery Section
    galleryTitle: 'Qalereya',
    gallerySubtitle: 'Sizi gözləyən atmosfer və mətbəxi hiss edin',
    
    // Contact Section
    contactTitle: 'Bizimlə əlaqə saxlayın',
    contactSubtitle: 'Orijinal Gürcü mətbəxini yaşamağa hazırsınız? Bizimlə əlaqə saxlayın',
    locationTitle: 'Ünvan',
    aboutUsTitle: 'Haqqımızda',
    contactUsTitle: 'Əlaqə',
    findUs: 'Bizi tapın',
    findUsDesc: 'Bakının mərkəzində yerləşir, ictimai nəqliyyatla asanlıqla çatmaq olar',
    getDirections: 'Yol göstər',
    
    // Footer
    footerDesc: 'Mürəkkəb yeməkxana və isti qonaqpərvərliklə orijinal Gürcü dadlarını Bakıya gətiririk.',
    quickLinks: 'Sürətli keçidlər',
    hoursLocation: 'İş vaxtı və ünvan',
    copyright: '© 2024 Georgian Point. Bütün hüquqlar qorunur.'
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['en']] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}