import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import LogoStrip from "@/components/LogoStrip";
import About from "@/components/About";
import Events from "@/components/Events";
import Schedule from "@/components/Schedule";
import Gallery from "@/components/Gallery";
import Registration from "@/components/Registration";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background snap-y">
      <Navbar />
      <Hero />
      <LogoStrip />
      <About />
      <Events />
      <Schedule />
      <Gallery />
      <Registration />
      <Footer />
    </div>
  );
};

export default Index;
