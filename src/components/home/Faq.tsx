'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { PlusIcon, XMarkIcon, ArrowRightIcon } from '@heroicons/react/24/outline';

const faqs = [
  {
    question: "Comment débuter avec Monya Industrie ?",
    answer: "C'est très simple ! Contactez-nous via le formulaire ou par téléphone. Un ingénieur dédié analysera vos besoins techniques sous 24h pour définir la solution la plus adaptée à votre infrastructure."
  },
  {
    question: "Sur quelles plateformes ou zones intervenez-vous ?",
    answer: "Nous opérons sur l'ensemble du territoire national avec une base logistique forte à Douala. Nos services couvrent les installations industrielles, médicales et les sites de construction à haut risque."
  },
  {
    question: "Vos solutions sont-elles sécurisées et certifiées ?",
    answer: "La sécurité est notre coeur de métier. Tous nos équipements de lutte contre l'incendie et de gaz techniques répondent aux normes NF, EN et ISO les plus strictes pour garantir une fiabilité totale."
  }
];

export default function Faq() {
  const [expanded, setExpanded] = useState<number | null>(0); 

  return (
    <section className="bg-white py-24 antialiased">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Header Style "Clarity Corner" */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <h2 className="text-5xl md:text-6xl font-black text-[#0a192f] tracking-tight">
            Clarity Corner: <span className="text-zinc-400">Your FAQs</span>
          </h2>
          
          {/* Remplacement du bouton par un Link vers /contact */}
          <Link 
            href="/contact"
            className="flex items-center gap-3 px-8 py-4 border border-zinc-200 rounded-xl font-black text-[11px] uppercase tracking-[0.2em] text-[#0a192f] hover:bg-[#0a192f] hover:text-white transition-all active:scale-95 shadow-sm group"
          >
            <ArrowRightIcon className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            Nous contacter
          </Link>
        </div>

        {/* Conteneur Gris FAQ */}
        <div className="bg-[#f9fafb] rounded-[2.5rem] p-4 md:p-12 border border-zinc-100/50">
          <div className="divide-y divide-zinc-200/60">
            {faqs.map((faq, index) => (
              <div key={index} className="py-8 first:pt-0 last:pb-0">
                <button
                  onClick={() => setExpanded(expanded === index ? null : index)}
                  className="w-full flex items-start gap-6 text-left group"
                >
                  {/* Icône de contrôle à gauche - Utilisation du Bleu Horizon au focus */}
                  <div className="mt-1 shrink-0">
                    {expanded === index ? (
                      <div className="p-1 bg-[#2683c6]/10 rounded-md">
                        <XMarkIcon className="w-5 h-5 text-[#2683c6]" />
                      </div>
                    ) : (
                      <div className="p-1 bg-zinc-200/50 rounded-md group-hover:bg-zinc-200 transition-colors">
                        <PlusIcon className="w-5 h-5 text-zinc-400 group-hover:text-zinc-600" />
                      </div>
                    )}
                  </div>

                  <div className="flex-1">
                    <span className={`text-xl font-bold tracking-tight transition-colors duration-300 ${expanded === index ? 'text-[#0a192f]' : 'text-zinc-600 group-hover:text-[#0a192f]'}`}>
                      {faq.question}
                    </span>

                    <AnimatePresence>
                      {expanded === index && (
                        <motion.div
                          initial={{ height: 0, opacity: 0, marginTop: 0 }}
                          animate={{ height: "auto", opacity: 1, marginTop: 24 }}
                          exit={{ height: 0, opacity: 0, marginTop: 0 }}
                          transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="text-zinc-500 text-lg leading-relaxed max-w-4xl font-medium">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}