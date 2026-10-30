'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { ShieldCheckIcon, BeakerIcon, FireIcon, AcademicCapIcon } from '@heroicons/react/24/outline';
// Import du service centralisé
import { sendWhatsAppMessage } from '@/utils/whatsappService';

const services = [
  {
    title: "Protection contre l'incendie",
    description: "Installation et maintenance rigoureuse de vos systèmes de lutte contre l'incendie. Nous fournissons des équipements certifiés adaptés aux environnements à risques.",
    icon: <FireIcon className="w-6 h-6" />,
    image: "https://res.cloudinary.com/dhfasi2fh/image/upload/v1777988763/incendie_1_sxfjnv.png",
    accent: "Expertise, Pose de canalisation, Vérification, Recharge."
  },
  {
    title: "Secteur Médical",
    description: "Spécialistes de la distribution de fluides médicaux, nos techniciens assurent la conformité et la sécurité des installations de santé.",
    icon: <BeakerIcon className="w-6 h-6" />,
    image: "https://res.cloudinary.com/dhfasi2fh/image/upload/v1777990311/medical_l1hxwm.png",
    accent: "Ingénierie d'assistance, SAV, Installation réseaux médicaux."
  },
  {
    title: "Soudage de Précision",
    description: "Maintenance de pointe pour postes à souder et installation de réseaux de gaz techniques pour machines automatiques.",
    icon: <ShieldCheckIcon className="w-6 h-6" />,
    image: "https://res.cloudinary.com/dhfasi2fh/image/upload/v1777991122/soudure_kjbl80.png",
    accent: "Maintenance préventive, Installation de réseaux, Assistance."
  },
  {
    title: "Formation Technique",
    description: "Transmission de savoir-faire à travers des formations certifiantes en sécurité incendie, soudage et gestion de projet industrielle.",
    icon: <AcademicCapIcon className="w-6 h-6" />,
    image: "https://res.cloudinary.com/dhfasi2fh/image/upload/v1777992794/it_ylwu0l.png",
    accent: "Management, Qualité, Sécurité, Pratiques théoriques."
  }
];

export default function ServicesSection() {
  return (
    <section className="bg-white py-24 md:py-32 antialiased border-t border-zinc-50">
      <div className="max-w-6xl mx-auto px-6">
        
        <div className="mb-24 flex flex-col items-center text-center">
          <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-[#2683c6] mb-4">
            Ingénierie & Services
          </h2>
          <p className="text-3xl md:text-4xl font-extrabold text-[#0a192f] tracking-tight">
            Solutions de pointe pour l&apos;industrie
          </p>
          <div className="mt-8 h-px w-12 bg-[#2683c6]/30"></div>
        </div>

        <div className="space-y-32 md:space-y-44">
          {services.map((service, index) => (
            <div 
              key={service.title}
              className={`flex flex-col lg:flex-row gap-12 lg:gap-24 items-center ${
                index % 2 !== 0 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              {/* Image avec effet de propagation douce au survol */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="w-full lg:w-1/2 relative aspect-[1.4/1] overflow-hidden rounded-[2.5rem] bg-zinc-100 shadow-[0_20px_50px_rgba(38,131,198,0.1)] border border-zinc-100 group"
              >
                <Image 
                  src={service.image} 
                  alt={service.title}
                  fill
                  sizes="(max-w-1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                {/* Overlay Bleu Horizon subtil */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#2683c6]/10 to-transparent"></div>
              </motion.div>

              <div className="w-full lg:w-1/2 flex flex-col items-start">
                <div className="mb-6 flex items-center gap-3">
                  <div className="text-[#2683c6] p-1">
                    {service.icon}
                  </div>
                  <span className="h-px w-8 bg-[#2683c6]/20"></span>
                </div>

                <h3 className="text-2xl md:text-3xl font-bold text-[#0a192f] tracking-tight mb-6">
                  {service.title}
                </h3>

                <p className="text-zinc-500 text-base md:text-[17px] leading-relaxed mb-10 max-w-lg">
                  {service.description}
                </p>

                {/* Spécificités - Couleur Bleu Lagune pour la stabilité technique */}
                <div className="w-full max-w-sm p-5 rounded-2xl border border-[#1d6686]/10 bg-[#1d6686]/5 mb-10">
                  <span className="text-[9px] font-black uppercase tracking-widest text-[#1d6686] block mb-3">
                    Spécificités techniques
                  </span>
                  <p className="text-sm font-semibold text-zinc-800 leading-snug italic">
                    {service.accent}
                  </p>
                </div>

                {/* Bouton connecté à WhatsApp */}
                <motion.button 
                  onClick={() => sendWhatsAppMessage('devis', { 
                    clientName: "Client Industriel", 
                    serviceName: service.title, 
                    description: `Demande d'étude pour : ${service.title}` 
                  })}
                  whileHover="hover"
                  whileTap={{ scale: 0.98 }}
                  className="relative group flex items-center gap-4 overflow-hidden px-10 py-5 bg-[#0a192f] rounded-2xl transition-colors duration-500 shadow-lg shadow-[#0a192f]/5"
                >
                  {/* Remplissage Bleu Horizon doux au survol */}
                  <motion.div
                    variants={{
                      hover: { opacity: 1, y: 0 }
                    }}
                    transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                    initial={{ opacity: 0, y: 10 }}
                    className="absolute inset-0 z-0 bg-[#2683c6]"
                  />
                  
                  <motion.span 
                    variants={{
                      hover: { color: "#ffffff" }
                    }}
                    transition={{ duration: 0.3 }}
                    className="relative z-10 text-white text-[11px] font-black uppercase tracking-[0.2em]"
                  >
                    Demander un devis technique
                  </motion.span>
                  
                  <motion.span 
                    variants={{
                      hover: { x: 4 }
                    }}
                    transition={{ duration: 0.3 }}
                    className="relative z-10 text-white text-xl"
                  >
                    →
                  </motion.span>
                </motion.button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}