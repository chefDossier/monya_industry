'use client';

import { motion } from 'framer-motion';
import { 
  UserGroupIcon, 
  BriefcaseIcon, 
  CheckBadgeIcon, 
  ClockIcon 
} from '@heroicons/react/24/outline';

const stats = [
  { label: 'Projets Livrés', value: '150+', icon: <BriefcaseIcon className="w-5 h-5" /> },
  { label: 'Experts', value: '25+', icon: <UserGroupIcon className="w-5 h-5" /> },
  { label: 'Expérience', value: '10 ans', icon: <ClockIcon className="w-5 h-5" /> },
  { label: 'Conformité', value: '100%', icon: <CheckBadgeIcon className="w-5 h-5" /> },
];

export default function ImpactSection() {
  return (
    <section className="bg-white py-12 md:py-20 antialiased">
      <div className="max-w-5xl mx-auto px-6">
        
        {/* La Carte d'Impact : Fond sombre, bords arrondis, largeur contenue */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative overflow-hidden bg-[#1a5f7a] rounded-[2.5rem] p-8 md:p-16 shadow-[0_30px_60px_rgba(26,95,122,0.15)]"
        >
          {/* Texture discrète en arrière-plan */}
          <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px]"></div>

          <div className="relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
            {stats.map((stat, index) => (
              <div 
                key={index}
                className="flex flex-col items-center text-center"
              >
                {/* Icône avec propagation de couleur douce (#2589b0) */}
                <div className="mb-4 p-3 rounded-xl bg-white/10 text-[#2589b0] transition-transform duration-500 hover:scale-110">
                  {stat.icon}
                </div>
                
                <div className="text-3xl md:text-4xl font-black text-white mb-1 tracking-tight">
                  {stat.value}
                </div>
                
                <div className="text-[9px] font-black uppercase tracking-[0.2em] text-white/50">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Bandeau Partenaires ultra-minimaliste en dessous */}
        <div className="mt-12 flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-30 grayscale contrast-125">
           <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest border-r border-zinc-200 pr-8 hidden md:block">Partenaires Stratégiques</span>
           <span className="font-bold text-[#1a5f7a] text-sm tracking-tighter">PARTENAIRE_01</span>
           <span className="font-bold text-[#1a5f7a] text-sm tracking-tighter">PARTENAIRE_02</span>
           <span className="font-bold text-[#1a5f7a] text-sm tracking-tighter">PARTENAIRE_03</span>
        </div>
      </div>
    </section>
  );
}