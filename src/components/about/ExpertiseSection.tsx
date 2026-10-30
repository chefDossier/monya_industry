'use client';

import { motion } from 'framer-motion';
import { CheckCircleIcon } from '@heroicons/react/24/solid';

const expertises = [
  "Fourniture de matériel, produits et équipement de soudage",
  "Matériel médical de haute précision",
  "Gaz industriels, médicaux et réfrigérants",
  "Lutte contre l'incendie : Extincteurs, R.I.A, colonnes sèches",
  "Équipements individuels et systèmes de détection automatique"
];

export default function ExpertiseSection() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          {/* Côté Gauche : Image stylisée */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl">
              <img 
                src="https://res.cloudinary.com/dhfasi2fh/image/upload/v1777993516/WhatsApp_Image_2026-05-04_at_13.33.12_cbqvcy.jpg" // Assure-toi d'avoir cette image sans fond si possible
                alt="Équipements Gaziers Monya"
                className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700"
              />
            </div>
            {/* Décoration arrière : Forme géométrique douce */}
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-[#2589b0]/5 rounded-full blur-3xl -z-10"></div>
          </motion.div>

          {/* Côté Droit : Contenu Textuel */}
          <div className="w-full lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-[#2589b0] font-black text-[10px] uppercase tracking-[0.4em] mb-6">
                Notre Expertise
              </h2>
              <h3 className="text-4xl md:text-5xl font-black text-[#0a192f] leading-tight mb-8">
                Une entreprise spécialisée <br />
                <span className="text-[#1a5f7a]/40 text-3xl md:text-4xl">dans les solutions critiques.</span>
              </h3>

              {/* Liste des expertises avec icônes */}
              <div className="space-y-4 mb-10">
                {expertises.map((item, index) => (
                  <div key={index} className="flex items-start gap-4 group">
                    <CheckCircleIcon className="w-6 h-6 text-[#2589b0] shrink-0 transition-transform group-hover:scale-110" />
                    <p className="text-zinc-600 font-medium leading-relaxed">
                      {item}
                    </p>
                  </div>
                ))}
              </div>

              {/* Paragraphes de réassurance */}
              <div className="space-y-6 border-l-2 border-zinc-100 pl-8">
                <p className="text-zinc-500 leading-relaxed italic">
                  Notre personnel est compétent et expérimenté dans le domaine des prestations, de la maintenance des postes à souder, et de l&apos;installation des réseaux de fluides médicaux.
                </p>
                <p className="text-zinc-500 leading-relaxed">
                  De par la grande expertise de notre équipe managériale, nous dispensons des formations spécialisées sur les risques liés à l&apos;utilisation des gaz industriels et médicaux.
                </p>
              </div>

              {/* Signature de confiance */}
              <div className="mt-12 flex items-center gap-4">
                <div className="h-px w-12 bg-[#2589b0]"></div>
                <span className="text-[10px] font-black uppercase tracking-widest text-[#0a192f]">
                  Engagement Qualité AFNOR & ISO
                </span>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}