'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { PhoneIcon, EnvelopeIcon, MapPinIcon } from '@heroicons/react/24/outline';

const navigation = {
  solutions: [
    { name: 'Protection Incendie', href: '#' },
    { name: 'Secteur Médical', href: '#' },
    { name: 'Soudage de Précision', href: '#' },
    { name: 'Formation Technique', href: '#' },
  ],
  support: [
    { name: 'À propos', href: '/a-propos' },
    { name: 'Certifications', href: '#' },
    { name: 'Contact Express', href: '/contact' },
    { name: 'Maintenance SAV', href: '#' },
  ],
  social: [
    { name: 'LinkedIn', href: '#' },
    { name: 'Facebook', href: '#' },
  ],
};

export default function Footer() {
  return (
    <footer className="relative bg-[#0a192f] border-t border-white/5 overflow-hidden">
      
      {/* 1. INTEGRATION DU PATTERN MONYA (P1.pdf) */}
      {/* On utilise le pattern comme un filigrane technique en haut du footer */}
      <div className="absolute top-0 left-0 w-full h-32 opacity-10 pointer-events-none">
        <div 
          className="w-full h-full" 
          style={{ 
            backgroundImage: `url('/logo/pattern-monya.png')`, // Exportez la page 1 de P1.pdf en PNG
            backgroundSize: '400px',
            backgroundRepeat: 'repeat'
          }} 
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a192f]/0 to-[#0a192f]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-24 pb-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          
          {/* Colonne 1 : Branding & Identité */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-flex flex-col mb-8 group">
              <span className="text-3xl font-black tracking-[-0.05em] uppercase italic text-white group-hover:text-[#2683c6] transition-colors">
                Monya<span className="text-[#2683c6]">.</span>
              </span>
              <span className="text-[9px] font-black uppercase tracking-[0.6em] leading-none mt-1 text-white/40 group-hover:text-[#2683c6]/60 transition-colors">
                Industrie
              </span>
            </Link>
            <p className="text-zinc-400 text-sm leading-relaxed font-medium">
              L&apos;excellence technique au service de l&apos;industrie camerounaise. 
              Ingénierie de précision, maintenance certifiée et solutions durables pour les secteurs critiques.
            </p>
          </div>

          {/* Colonne 2 : Solutions (Bleu Horizon) */}
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-[#2683c6] mb-8 flex items-center gap-2">
              <span className="w-4 h-[2px] bg-[#2683c6]" />
              Solutions
            </h4>
            <ul className="space-y-4">
              {navigation.solutions.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-zinc-400 hover:text-[#2683c6] text-sm transition-all hover:translate-x-1 inline-block">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Colonne 3 : Compagnie (Bleu Horizon) */}
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-[#2683c6] mb-8 flex items-center gap-2">
              <span className="w-4 h-[2px] bg-[#2683c6]" />
              Compagnie
            </h4>
            <ul className="space-y-4">
              {navigation.support.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-zinc-400 hover:text-[#2683c6] text-sm transition-all hover:translate-x-1 inline-block">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Colonne 4 : Siège Social (Bleu Lagune) */}
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-[#1d6686] mb-8 flex items-center gap-2">
              <span className="w-4 h-[2px] bg-[#1d6686]" />
              Siège Social
            </h4>
            <ul className="space-y-6">
              <li className="flex gap-4 group">
                <div className="w-10 h-10 shrink-0 border border-white/10 flex items-center justify-center group-hover:border-[#1d6686] transition-colors">
                  <MapPinIcon className="w-5 h-5 text-[#1d6686]" />
                </div>
                <span className="text-zinc-400 text-sm leading-snug">
                  Immeuble Blue, marché Saker<br />
                  <span className="text-white/60 font-bold tracking-widest text-[10px]">B.P. : 8838 Douala, CM</span>
                </span>
              </li>
              <li className="flex gap-4 group">
                <div className="w-10 h-10 shrink-0 border border-white/10 flex items-center justify-center group-hover:border-[#1d6686] transition-colors">
                  <PhoneIcon className="w-5 h-5 text-[#1d6686]" />
                </div>
                <div className="flex flex-col italic font-black text-white text-sm tracking-tight">
                  <span>+237 677 092 043</span>
                  <span className="text-[#1d6686]">+237 659 458 230</span>
                </div>
              </li>
              <li className="flex gap-4 group">
                <div className="w-10 h-10 shrink-0 border border-white/10 flex items-center justify-center group-hover:border-[#1d6686] transition-colors">
                  <EnvelopeIcon className="w-5 h-5 text-[#1d6686]" />
                </div>
                <span className="text-zinc-400 text-sm break-all font-medium hover:text-white transition-colors cursor-pointer">
                  serviceclient@monyaindustrie.com
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Barre de Signature (Respect strict Mankis) */}
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-4">
            <div className="w-2 h-2 bg-[#2683c6]" />
            <p className="text-[9px] font-black text-zinc-500 uppercase tracking-[0.4em]">
              © 2026 MONYA INDUSTRIE. INDUSTRIAL SYSTEM LOGIC.
            </p>
          </div>
          
          <a href="https://www.mankisglobal.com/" target="_blank" className="group flex items-center gap-3 bg-white/5 px-4 py-2 hover:bg-white transition-all">
            <span className="text-[8px] text-zinc-500 uppercase tracking-widest font-bold group-hover:text-black">Powered by</span>
            <span className="text-white font-black text-[11px] tracking-[0.3em] group-hover:text-[#0a192f] transition-colors uppercase">
              Mankis
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}