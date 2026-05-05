import HeroGeneric from "@/components/layout/HeroGeneric";
import ExpertiseSection from "@/components/about/ExpertiseSection";
import TeamSection from "@/components/about/TeamSection";
import PartnersGrid from "@/components/about/PartnersGrid"; // Ton nouveau composant grille
import FinalCTA from "@/components/about/FinalCTA"; // Importation du CTA

export default function AboutPage() {
  return (
    <main className="bg-white min-h-screen">
      {/* 1. Hero : Identité et Vision */}
      <HeroGeneric 
        title={
          <>
            L&apos;excellence technique <br />
            <span className="text-[#2589b0]">au cœur de l&apos;industrie.</span>
          </>
        }
        description="Depuis notre siège à Douala, Monya Industrie s'impose comme le partenaire de confiance pour la sécurité incendie et la maintenance de haute précision."
        imagePath="https://res.cloudinary.com/dhfasi2fh/image/upload/v1777993873/about_nj0jea.jpg"
        badgeText="Notre Identité"
      />

      {/* 2. Expertise : Détail des métiers */}
      <div className="relative z-10 mt-20"> 
        {/* On peut faire chevaucher légèrement pour un effet de profondeur */}
        <ExpertiseSection />
      </div>

      {/* 3. L'Équipe : L'aspect humain */}
      <TeamSection />
        
      {/* 4. Partenaires : Preuve sociale (Logos alignés) */}
      <PartnersGrid />

      {/* 5. CTA Final : Conversion */}
      {/* On le place ici pour clore la narration de la page */}
      <FinalCTA />

    </main>
  );
}