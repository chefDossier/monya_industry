'use client';

import { motion } from 'framer-motion';
import { ArrowRightIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';
import Image from 'next/image';

export default function FinalCTA() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative overflow-hidden rounded-[3rem] min-h-[500px] flex items-center justify-center text-center"
        >
          {/* Image de fond avec Next.js Image */}
          <Image
            src="https://res.cloudinary.com/dhfasi2fh/image/upload/v1777985093/cta_am8mv8.jpg" // Assure-toi que l'extension est correcte (.jpg, .png, etc.)
            alt="Monya Industrie Infrastructure"
            fill
            className="object-cover transition-transform duration-1000 hover:scale-105"
            priority
          />

          {/* Overlay sombre pour la lisibilité */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a192f]/80 via-[#0a192f]/70 to-[#0a192f]/90 z-10"></div>

          {/* Contenu textuel */}
          <div className="relative z-20 max-w-3xl mx-auto px-8">
            <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-[#2589b0] mb-6">
              Prêt pour l'étape suivante ?
            </h2>
            
            <p className="text-3xl md:text-5xl font-black text-white tracking-tight mb-8 leading-[1.1]">
              Propulsez votre infrastructure dans une <span className="text-white/60 italic font-serif">nouvelle dimension.</span>
            </p>

            <p className="text-zinc-300 text-lg mb-12 max-w-xl mx-auto font-medium">
              Rejoignez les leaders qui nous font confiance pour concevoir des solutions robustes, durables et performantes.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link href="/contact" className="group">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-8 py-4 bg-[#2589b0] text-white font-black uppercase text-[11px] tracking-widest rounded-full flex items-center gap-3 shadow-2xl shadow-black/50 hover:bg-white hover:text-[#0a192f] transition-all duration-300"
                >
                  Démarrer un projet
                  <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </motion.div>
              </Link>

              <Link href="/services" className="text-white/70 hover:text-white text-[11px] font-black uppercase tracking-widest transition-colors border-b border-white/20 pb-1 hover:border-[#2589b0]">
                Voir nos expertises
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Localisation */}
        <div className="mt-12 flex items-center justify-center gap-4 opacity-30">
          <div className="h-[1px] w-12 bg-zinc-300"></div>
          <p className="text-[9px] font-bold uppercase tracking-widest text-zinc-500">
            Expertise locale • Standard international
          </p>
          <div className="h-[1px] w-12 bg-zinc-300"></div>
        </div>
      </div>
    </section>
  );
}