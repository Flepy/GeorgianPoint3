import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import MenuPreview from "@/components/MenuPreview";
import Gallery from "@/components/Gallery";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="bg-dark-bg text-white font-inter">
      <Navigation />
      <Hero />
      <About />
      <MenuPreview />
      <Gallery />
      <Contact />
      <Footer />
    </div>
  );
}
