'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

const partners = [
  { name: 'Perenco', logo: '/partners/perenco.png' },
  { name: 'AGL', logo: '/partners/agl.png' },
  { name: 'Alucam', logo: '/partners/alucam.png' },
  { name: 'Camfood', logo: '/partners/camfood.png' },
  { name: 'CNIC', logo: '/partners/cnic.png' },
  { name: 'Source du Pays', logo: '/partners/sp.png' },
];

export default function PartnersGrid() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Header - Aligné sur la grille */}
        <div className="mb-16">
          <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-[#2589b0] mb-4">
            Réseau de Confiance
          </h2>
          <p className="text-3xl md:text-4xl font-black text-[#0a192f] tracking-tight">
            Nos partenaires <span className="text-[#2589b0]">stratégiques.</span>
          </p>
        </div>

        {/* Grille des partenaires */}
        {/* On utilise -mx-4 sur le conteneur pour que le premier logo 
            soit visuellement aligné avec le texte au-dessus */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center -mx-4">
          {partners.map((partner, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col items-center justify-center p-4 group"
            >
              {/* Conteneur Logo : Couleurs vives et taille optimisée */}
              <div className="relative w-full h-16 md:h-20 transition-transform duration-500 group-hover:scale-110">
                <Image
                  src={partner.logo}
                  alt={partner.name}
                  fill
                  className="object-contain"
                  priority
                />
              </div>

              {/* Petit indicateur au survol pour l'originalité */}
              <div className="mt-4 flex flex-col items-center">
                <span className="text-[8px] font-black uppercase tracking-[0.2em] text-zinc-300 group-hover:text-[#2589b0] transition-colors">
                  {partner.name}
                </span>
                <div className="mt-1 h-[1px] w-0 group-hover:w-4 bg-[#2589b0] transition-all duration-300"></div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Ligne décorative fine pour fermer la section */}
        <div className="mt-20 w-full h-[1px] bg-gradient-to-r from-zinc-100 via-zinc-50 to-transparent"></div>
      </div>
    </section>
  );
}