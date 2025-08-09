import { UtensilsCrossed, Wine, Cake } from "lucide-react";

export default function MenuPreview() {
  const menuCategories = [
    {
      icon: <UtensilsCrossed className="w-10 h-10 text-gold mb-4" />,
      title: "Traditional Mains",
      description: "Authentic Georgian dishes including khachapuri, khinkali, and mtsvadi",
      items: [
        "Khachapuri Adjarian • $18",
        "Khinkali (8 pcs) • $16",
        "Mtsvadi Georgian BBQ • $24",
        "Chakapuli Stew • $20"
      ]
    },
    {
      icon: <Wine className="w-10 h-10 text-gold mb-4" />,
      title: "Premium Wines",
      description: "Curated selection of Georgian wines and international vintages",
      items: [
        "Saperavi Red Wine • $45",
        "Rkatsiteli White • $38",
        "Kindzmarauli Semi-sweet • $52",
        "Mukuzani Dry Red • $48"
      ]
    },
    {
      icon: <Cake className="w-10 h-10 text-gold mb-4" />,
      title: "Desserts & More",
      description: "Traditional sweets and contemporary creations",
      items: [
        "Churchkhela • $12",
        "Georgian Honey Cake • $14",
        "Pelamushi • $10",
        "Baklava Selection • $16"
      ]
    }
  ];

  return (
    <section id="menu" className="py-20 bg-dark-bg">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-playfair font-bold text-gold mb-4">Our Signature Menu</h2>
        <p className="text-gray-300 text-xl mb-12 max-w-2xl mx-auto">
          Discover the rich culinary heritage of Georgia through our carefully crafted dishes
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {menuCategories.map((category, index) => (
            <div key={index} className="bg-dark-gray p-8 rounded-lg hover-scale hover:bg-opacity-80 transition-all duration-300">
              {category.icon}
              <h3 className="text-2xl font-playfair font-bold text-gold mb-4">{category.title}</h3>
              <p className="text-gray-300 mb-4">{category.description}</p>
              <ul className="text-gray-400 space-y-2">
                {category.items.map((item, itemIndex) => (
                  <li key={itemIndex}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        <button className="bg-gold text-dark-bg px-8 py-3 rounded-full hover:bg-yellow-500 transition-colors duration-300 font-medium text-lg hover-scale">
          View Full Menu
        </button>
      </div>
    </section>
  );
}
