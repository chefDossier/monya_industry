'use client';
import { motion } from 'framer-motion';
import { 
  ShieldCheckIcon, 
  BeakerIcon, 
  WrenchScrewdriverIcon, 
  AcademicCapIcon 
} from '@heroicons/react/24/outline';
// Import du service WhatsApp
import { sendWhatsAppMessage } from '@/utils/whatsappService';

// Un petit dictionnaire pour retrouver l'icône
const iconMap: Record<string, any> = {
  incendie: ShieldCheckIcon,
  medical: BeakerIcon,
  soudage: WrenchScrewdriverIcon,
  formation: AcademicCapIcon,
};

interface ServiceProps {
  service: {
    id: string;
    title: string;
    description: string;
    iconId: string;
    features: string[];
    color: string;
  };
  index: number;
}

export const ServiceCard = ({ service, index }: ServiceProps) => {
  const Icon = iconMap[service.iconId] || ShieldCheckIcon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group relative bg-white border border-zinc-200 p-8 md:p-14 flex flex-col justify-between min-h-[550px] transition-all duration-500 hover:border-[#2683c6]/30 hover:shadow-[0_20px_50px_rgba(0,0,0,0.05)]"
    >
      {/* Ligne de couleur supérieure - Propagation Douce au survol */}
      <div 
        className="absolute top-0 left-0 h-1.5 transition-all duration-700 ease-in-out group-hover:w-full" 
        style={{ backgroundColor: service.color, width: '60px' }}
      />

      <div>
        <div className="mb-10 flex items-center justify-between">
          <Icon className="w-14 h-14 stroke-[1.2] text-[#0a192f] group-hover:scale-110 transition-transform duration-500" />
          <span className="text-4xl font-black text-zinc-50 group-hover:text-zinc-100 transition-colors uppercase italic select-none">
            0{index + 1}
          </span>
        </div>

        <h3 className="text-3xl md:text-4xl font-black text-[#0a192f] tracking-tighter uppercase italic leading-none mb-6">
          {service.title}
        </h3>

        <p className="text-zinc-500 text-base leading-relaxed mb-10 max-w-md">
          {service.description}
        </p>

        <ul className="grid grid-cols-1 gap-y-3 mb-12">
          {service.features.map((feature, i) => (
            <li key={i} className="flex items-start gap-4 text-[11px] font-bold uppercase tracking-tight text-[#0a192f]/80 group/item">
              <div 
                className="w-2 h-2 mt-1 rotate-45 group-hover/item:rotate-90 transition-transform flex-shrink-0"
                style={{ backgroundColor: service.color }} 
              />
              {feature}
            </li>
          ))}
        </ul>
      </div>

      {/* Bouton connecté à WhatsApp */}
      <button 
        onClick={() => sendWhatsAppMessage('devis', { 
          clientName: "Partenaire Industriel", 
          serviceName: service.title, 
          description: `Demande de cotation pour le service : ${service.title}` 
        })}
        className="w-fit px-10 py-5 bg-[#0a192f] text-white text-[10px] font-black uppercase tracking-[0.2em] hover:bg-[#2683c6] transition-all duration-300 shadow-lg shadow-[#0a192f]/10 active:scale-95"
      >
        Demander un devis
      </button>
    </motion.div>
  );
};