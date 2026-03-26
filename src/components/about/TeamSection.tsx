'use client';

import { motion } from 'framer-motion';
import { EnvelopeIcon } from '@heroicons/react/24/outline';

const team = [
  {
    name: "Mounir Mohamed",
    role: "Directeur Technique",
    specialty: "Expertise Gazière & Cryogénie",
    image: "/about/team/wo1.jpg", // À placer dans public/about/team/
    linkedin: "#"
  },
  {
    name: "Maxwell Fonou",
    role: "Responsable Maintenance",
    specialty: "Systèmes de Sécurité Incendie",
    image: "/about/team/wo2.jpg",
    linkedin: "#"
  },
  {
    name: "Rukiel",
    role: "Ingénieur Fluides",
    specialty: "Réseaux Médicaux & Gaz",
    image: "/about/team/wo3.jpg",
    linkedin: "#"
  },
  {
    name: "Madame Edith",
    role: "Coordination Projets",
    specialty: "Gestion Clientèle & Qualité",
    image: "/about/team/wo4.jpg",
    linkedin: "#"
  },
  {
    name: "Maxwell Fonou",
    role: "Responsable Maintenance",
    specialty: "Systèmes de Sécurité Incendie",
    image: "/about/team/h1.jpg",
    linkedin: "#"
  },
  {
    name: "Rukiel",
    role: "Ingénieur Fluides",
    specialty: "Réseaux Médicaux & Gaz",
    image: "/about/team/h2.jpg",
    linkedin: "#"
  },
  {
    name: "Madame Edith",
    role: "Coordination Projets",
    specialty: "Gestion Clientèle & Qualité",
    image: "/about/team/h1.jpg",
    linkedin: "#"
  }
];

export default function TeamSection() {
  return (
    <section className="py-24 bg-zinc-50/50">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header de section */}
        <div className="mb-20 text-center">
          <h2 className="text-[#2589b0] font-black text-[10px] uppercase tracking-[0.4em] mb-4">
            Capital Humain
          </h2>
          <h3 className="text-4xl md:text-5xl font-black text-[#0a192f] tracking-tight">
            L&apos;expertise derrière <br />
            <span className="text-zinc-400">chaque solution.</span>
          </h3>
        </div>

        {/* Grille de l'équipe */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative"
            >
              {/* Carte Photo */}
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-zinc-200 shadow-xl shadow-zinc-200/50">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="h-full w-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
                />
                
                {/* Overlay au survol */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a192f] via-transparent to-transparent opacity-0 group-hover:opacity-90 transition-opacity duration-500 flex flex-col justify-end p-8">
                  <p className="text-[#2589b0] text-[10px] font-black uppercase tracking-widest mb-2">
                    Expertise
                  </p>
                  <p className="text-white text-sm font-medium leading-relaxed mb-6">
                    {member.specialty}
                  </p>
                  <div className="flex gap-4">
                     <a href={member.linkedin} className="p-2 bg-white/10 rounded-lg hover:bg-[#2589b0] transition-colors">
                       <span className="text-white text-[10px] font-bold">LinkedIn</span>
                     </a>
                     <button className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors">
                       <EnvelopeIcon className="w-4 h-4 text-white" />
                     </button>
                  </div>
                </div>
              </div>

              {/* Infos fixes sous la carte */}
              <div className="mt-6 text-center">
                <h4 className="text-xl font-black text-[#0a192f] tracking-tight">
                  {member.name}
                </h4>
                <p className="text-[#1a5f7a] text-[10px] font-black uppercase tracking-[0.2em] mt-1">
                  {member.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Note de recrutement discrète */}
        <div className="mt-20 text-center">
          <p className="text-zinc-400 text-sm">
            Vous souhaitez rejoindre l&apos;aventure Monya Industrie ? 
            <button className="ml-2 text-[#2589b0] font-bold hover:underline">Découvrez nos opportunités →</button>
          </p>
        </div>
      </div>
    </section>
  );
}