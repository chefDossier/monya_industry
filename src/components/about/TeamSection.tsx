'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

const insights = [
  {
    title: "La Vision de la Direction",
    subtitle: "NYAME — PDG",
    description: "L'innovation industrielle n'est pas seulement une question de machines, c'est un engagement envers la sécurité et l'excellence locale. Notre mission est de transformer chaque défi technique en une solution durable pour l'Afrique.",
    image: "https://res.cloudinary.com/dhfasi2fh/image/upload/v1777995330/WhatsApp_Image_2026-05-05_at_16.33.50_1_bdu3xl.jpg", // Image du PDG
    accent: "Le leadership par l'expertise."
  },
  {
    title: "La Force du Collectif",
    subtitle: "Notre Équipe Interdisciplinaire",
    description: "Ingénieurs, techniciens et coordinateurs : nos talents unissent leurs forces pour garantir une réactivité sans faille. C'est cette synergie qui fait de Monya Industrie le partenaire de confiance des plus grands chantiers.",
    image: "https://res.cloudinary.com/dhfasi2fh/image/upload/v1777995362/WhatsApp_Image_2026-05-05_at_16.33.50_2_hamq55.jpg", // Image de l'équipe
    accent: "L'humain au cœur du système."
  }
];

export default function TeamSection() {
  return (
    <section className="py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Minimaliste */}
        <div className="mb-24">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-[#2589b0] font-black text-[10px] uppercase tracking-[0.5em] mb-6"
          >
            Capital Humain
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl font-black text-[#0a192f] tracking-tighter leading-none"
          >
            L&apos;excellence incarnée par <br />
            <span className="text-zinc-300 italic">nos experts.</span>
          </motion.h3>
        </div>

        {/* Section Duale (PDG & Equipe) */}
        <div className="space-y-32">
          {insights.map((item, index) => (
            <div 
              key={index}
              className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-16 items-center`}
            >
              {/* Image avec biseau caractéristique */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative flex-1 w-full aspect-[16/10] md:aspect-square group"
              >
                <div className="absolute inset-0 bg-[#2589b0] translate-x-4 translate-y-4 transition-transform group-hover:translate-x-2 group-hover:translate-y-2 duration-500" />
                <div className="relative h-full w-full overflow-hidden border border-zinc-100">
                  <Image 
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes='100'
                    className="object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[#0a192f]/10 group-hover:bg-transparent transition-colors duration-500" />
                </div>
              </motion.div>

              {/* Texte descriptif */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="flex-1 space-y-8"
              >
                <div className="space-y-2">
                  <p className="text-[#2589b0] font-black text-xs uppercase tracking-widest italic">
                    {item.subtitle}
                  </p>
                  <h4 className="text-4xl font-black text-[#0a192f] tracking-tight uppercase leading-none">
                    {item.title}
                  </h4>
                </div>
                
                <p className="text-zinc-500 text-lg leading-relaxed font-medium">
                  &quot;{item.description}&quot;
                </p>

                <div className="pt-6 border-t border-zinc-100 inline-block">
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#0a192f]">
                    {item.accent}
                  </span>
                </div>
              </motion.div>
            </div>
          ))}
        </div>

        {/* Footer d'appel à l'action */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-32 p-12 bg-[#0a192f] text-center relative overflow-hidden"
        >
          <div className="relative z-10">
            <h5 className="text-white text-2xl font-black uppercase italic tracking-tighter mb-6">
              Prêt à collaborer avec les meilleurs ?
            </h5>
            <Link 
              href="/contact"
              className="inline-block px-10 py-4 bg-[#2589b0] text-white text-[10px] font-black uppercase tracking-widest hover:bg-white hover:text-[#0a192f] transition-all duration-300"
            >
              Contactez notre bureau technique
            </Link>
          </div>
          {/* Filigrane décoratif */}
          <span className="absolute -bottom-10 -right-10 text-9xl font-black text-white/[0.03] pointer-events-none select-none uppercase italic">
            Monya
          </span>
        </motion.div>

      </div>
    </section>
  );
}