import { MapPin, Clock, Phone, Map } from "lucide-react";

export default function Contact() {
  const contactInfo = [
    {
      icon: <MapPin className="w-6 h-6 text-white" />,
      title: "Location",
      content: "Landau 14, Baku, Azerbaijan"
    },
    {
      icon: <Clock className="w-6 h-6 text-white" />,
      title: "About Us",
      content: "Daily 12:00 - 01:00"
    },
    {
      icon: <Phone className="w-6 h-6 text-white" />,
      title: "Contact Us",
      content: "+994 50 997 06 06"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-dark-bg">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-gold mb-4">Contact Us</h2>
          <p className="text-gray-300 text-xl max-w-2xl mx-auto">
            Ready to experience authentic Georgian cuisine? Get in touch with us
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
          <h3 className="text-2xl font-playfair font-bold text-gold mb-4">Find Us</h3>
          <p className="text-gray-300 mb-6">Located in the heart of Baku, easily accessible by public transport</p>
          <button className="bg-gold text-dark-bg px-8 py-3 rounded-full hover:bg-yellow-500 transition-colors duration-300 font-medium hover-scale">
            Get Directions
          </button>
        </div>
      </div>
    </section>
  );
}
