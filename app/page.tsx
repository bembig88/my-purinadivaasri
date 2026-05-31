import HeroSection from "@/components/HeroSection";
import HouseTypeSection from "@/components/HouseTypeSection";
import SimulasiKPR from "@/components/SimulasiKPR";
import MapsSection from "@/components/MapsSection";
import ContactForm from "@/components/ContactForm";
import FloatingWhatsapp from "@/components/FloatingWhatsapp";

export default function Home() {
  return (
    <>
      <HeroSection />
      <HouseTypeSection />
      <SimulasiKPR />
      <MapsSection />
      <ContactForm />
      <FloatingWhatsapp />
    </>
  );
}
