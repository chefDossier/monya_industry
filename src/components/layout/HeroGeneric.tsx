'use client';

import Link from 'next/link';
import Image from 'next/image';

interface HeroProps {
  title: React.ReactNode;
  description: string;
  imagePath: string;
  primaryBtnText?: string;
  primaryBtnHref?: string;
  secondaryBtnText?: string;
  secondaryBtnHref?: string;
  badgeText?: string;
  isMain?: boolean; 
}

export default function HeroGeneric({
  title,
  description,
  imagePath,
  primaryBtnText = "Nos Produits",
  primaryBtnHref = "/products",
  secondaryBtnText = "Expertise Technique",
  secondaryBtnHref = "/contact",
  badgeText = "Solutions Certifiées",
  isMain = false
}: HeroProps) {
  
  // Génération dynamique de l'année en cours
  const currentYear = new Date().getFullYear();

  if (isMain) {
    return (
      <section className="relative h-screen min-h-[700px] w-full overflow-hidden bg-white antialiased">
        
        {/* Structure Triptyque */}
        <div className="absolute inset-0 flex flex-col md:flex-row w-full h-full">
          
          {/* Colonne Gauche - Soudure */}
          <div className="relative flex-1 h-full overflow-hidden group">
            <Image 
              src="/hero/left.jpeg" 
              alt="Soudage Industriel"
              fill
              priority
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            {/* Overlay bleu remonté (h-48 au lieu de h-32) */}
            <div className="absolute bottom-0 left-0 w-full h-48 bg-[#2683c6] clip-path-hero-left flex items-center px-8 pt-12">
               <span className="text-white text-6xl font-black italic opacity-40 tracking-tighter">
                {currentYear}
               </span>
            </div>
          </div>

          {/* Colonne Centrale - Logo & Services */}
          <div className="relative flex-[1.2] h-full bg-white z-10 flex flex-col items-center justify-center px-6 text-center border-x border-zinc-100">
            {/* Décoration biseautée haut remontée */}
            <div className="absolute top-0 w-full h-20 bg-[#2683c6] clip-path-hero-center-top"></div>
            
            <div className="mb-8">
              <Image 
                src="/logo/monya-logo.png" 
                alt="Monya Logo" 
                width={280} 
                height={120} 
                className="object-contain"
              />
            </div>

            <div className="space-y-1 mb-8">
              {["Gaz industriel & médical", "Soudage", "Equipements hospitaliers", "Protection incendie", "Maintenance et installation", "Ingénierie", "Formation"].map((service) => (
                <p key={service} className="text-[#0a192f] font-bold text-sm md:text-base uppercase tracking-tight">
                  {service}
                </p>
              ))}
            </div>

            <p className="text-[#2683c6] font-medium italic text-sm border-t border-zinc-200 pt-4">
              La sérénité dans vos besoins et services
            </p>

            <div className="mt-10 flex gap-4">
               <Link href={primaryBtnHref} className="px-6 py-3 bg-[#0a192f] text-white text-[10px] font-black uppercase tracking-widest hover:bg-[#2683c6] transition-all active:scale-95">
                  {primaryBtnText}
               </Link>
            </div>
          </div>

          {/* Colonne Droite - Incendie */}
          <div className="relative flex-1 h-full overflow-hidden group">
            <Image 
              src="/hero/right.jpeg" 
              alt="Protection Incendie"
              fill
              priority
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            {/* Overlay bleu biseauté droite remonté (h-64 au lieu de h-48) */}
            <div className="absolute bottom-0 right-0 w-full h-64 bg-[#0a192f] clip-path-hero-right flex items-end justify-end p-8">
               <div className="grid grid-cols-4 gap-2 opacity-30 mb-4">
                  {[...Array(12)].map((_, i) => <div key={i} className="w-1.5 h-1.5 bg-white rounded-full" />)}
               </div>
            </div>
          </div>
        </div>

        {/* Style CSS Inline : Coordonnées modifiées pour faire remonter les sommets des polygones */}
        <style jsx>{`
          /* Départ du biseau plus haut (y=20% au lieu de 40%) */
          .clip-path-hero-left { 
            clip-path: polygon(0 20%, 100% 100%, 0% 100%); 
          }
          /* Descente du biseau central plus marquée (y=50% au lieu de 30%) */
          .clip-path-hero-center-top { 
            clip-path: polygon(0 0, 100% 0, 100% 50%, 0 100%); 
          }
          /* Départ du biseau droit plus haut (y=30% au lieu de 100% sur le point pivot) */
          .clip-path-hero-right { 
            clip-path: polygon(100% 30%, 100% 100%, 0 100%); 
          }
        `}</style>
      </section>
    );
  }

  return (
    <section className="relative h-[65vh] min-h-[550px] w-full overflow-hidden antialiased border-b border-zinc-100 bg-[#0a2e3d]">
      <div className="absolute inset-0 z-0">
        <Image 
          src={imagePath} 
          alt="Expertise Industrielle Monya" 
          fill
          priority
          className="object-cover scale-105 opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a192f] via-[#0a192f]/80 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 h-full flex items-center pt-32 md:pt-40">
        <div className="max-w-2xl flex flex-col items-start">
          <div className="mb-6 inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 backdrop-blur-md">
            <span className="w-1.5 h-1.5 bg-[#2683c6] animate-pulse"></span>
            <span className="text-[9px] font-black uppercase tracking-[0.4em] text-white/80">
              {badgeText}
            </span>
          </div>

          <h1 className="text-3xl md:text-5xl font-black text-white leading-[1.1] tracking-tighter uppercase italic">
            {title}
          </h1>

          <p className="mt-6 max-w-lg text-xs md:text-sm text-zinc-300 leading-relaxed font-medium tracking-wide uppercase opacity-90">
            {description}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link href={primaryBtnHref} className="px-7 py-3.5 bg-[#2683c6] text-white text-[10px] font-black uppercase tracking-[0.2em] hover:bg-white hover:text-[#0a192f] transition-all duration-300 shadow-xl">
              {primaryBtnText}
            </Link>
            <Link href={secondaryBtnHref} className="px-7 py-3.5 border border-white/20 text-white text-[10px] font-black uppercase tracking-[0.2em] hover:bg-white hover:text-[#0a192f] transition-all duration-300 backdrop-blur-sm">
              {secondaryBtnText}
            </Link>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 w-1/3 h-1 bg-[#2683c6]"></div>
    </section>
  );
}