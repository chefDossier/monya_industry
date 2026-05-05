import HeroGeneric from "@/components/layout/HeroGeneric";
import ServicesSection from "@/components/home/ServicesSection";
import ImpactSection from "@/components/home/ImpactSection"; 
import Faq from "@/components/home/Faq";

export default function Home() {
  return (
    <main className="bg-white min-h-screen">
      {/* 1. Hero dynamisée avec les props de la Home */}
      <HeroGeneric 
        title={
          <>
            La sérénité dans <br />
            <span className="text-[#2589b0]">vos besoins & services.</span>
          </>
        }
        description="Monya Industrie déploie une expertise de pointe dans la fourniture d'équipements gaziers et de solutions de maintenance industrielle haute précision."
        imagePath="/hero/h.jpg"
        badgeText="Solutions Certifiées"
        primaryBtnText="Nos Produits"
        primaryBtnHref="/products"
        secondaryBtnText="Expertise Technique"
        secondaryBtnHref="/contact"
        isMain={true}
      />
      
      {/* 2. Les Services */}
      <ServicesSection />

      {/* 3. L'Impact (Format réduit & Carte flottante) */}
      <ImpactSection />

      {/* 4. La FAQ (Style Clarity Corner) */}
      <Faq />
    </main>
  );
}