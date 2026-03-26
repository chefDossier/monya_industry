'use client';

import Link from 'next/link';

interface HeroProps {
  title: React.ReactNode; 
  description: string;
  imagePath: string;
  primaryBtnText?: string;
  primaryBtnHref?: string;
  secondaryBtnText?: string;
  secondaryBtnHref?: string;
  badgeText?: string;
}

export default function HeroGeneric({
  title,
  description,
  imagePath,
  primaryBtnText = "Nos Produits",
  primaryBtnHref = "/products",
  secondaryBtnText = "Expertise Technique",
  secondaryBtnHref = "/contact",
  badgeText = "Solutions Certifiées"
}: HeroProps) {
  return (
    <section className="relative h-[65vh] min-h-[550px] w-full overflow-hidden antialiased border-b border-zinc-100 bg-[#0a2e3d]">
      
      {/* 1. Fond Image Dynamique */}
      <div className="absolute inset-0 z-0">
        <img 
          src={imagePath} 
          alt="Expertise Industrielle Monya" 
          className="h-full w-full object-cover object-center scale-105 opacity-60"
        />
        {/* Overlay technique : Dégradé plus profond pour la lisibilité sur les images claires */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a192f] via-[#0a192f]/80 to-transparent"></div>
      </div>

      {/* 2. Contenu de la Section avec Padding Top pour éviter le Header */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 h-full flex items-center pt-32 md:pt-40">
        <div className="max-w-2xl flex flex-col items-start">
          
          {/* Badge de secteur dynamique - Taille réduite */}
          <div className="mb-6 inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 backdrop-blur-md">
            <span className="w-1.5 h-1.5 bg-[#2683c6] animate-pulse"></span>
            <span className="text-[9px] font-black uppercase tracking-[0.4em] text-white/80">
              {badgeText}
            </span>
          </div>

          {/* Titre Puissant - Taille optimisée (4xl à 5xl) */}
          <h1 className="text-3xl md:text-5xl font-black text-white leading-[1.1] tracking-tighter uppercase italic">
            {title}
          </h1>

          {/* Argumentaire technique - Taille ajustée (text-sm) */}
          <p className="mt-6 max-w-lg text-xs md:text-sm text-zinc-300 leading-relaxed font-medium tracking-wide uppercase opacity-90">
            {description}
          </p>

          {/* CTAs Professionnels */}
          <div className="mt-8 flex flex-wrap gap-4">
            <Link 
              href={primaryBtnHref} 
              className="px-7 py-3.5 bg-[#2683c6] text-white text-[10px] font-black uppercase tracking-[0.2em] hover:bg-white hover:text-[#0a192f] transition-all duration-300 shadow-xl active:scale-95"
            >
              {primaryBtnText}
            </Link>
            <Link 
              href={secondaryBtnHref} 
              className="px-7 py-3.5 border border-white/20 text-white text-[10px] font-black uppercase tracking-[0.2em] hover:bg-white hover:text-[#0a192f] transition-all duration-300 backdrop-blur-sm"
            >
              {secondaryBtnText}
            </Link>
          </div>
        </div>
      </div>

      {/* Détail visuel : Accent de marque Monya */}
      <div className="absolute bottom-0 left-0 w-1/3 h-1 bg-[#2683c6]"></div>
    </section>
  );
}