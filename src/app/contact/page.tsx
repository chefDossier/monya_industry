'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  EnvelopeIcon, 
  PhoneIcon, 
  MapPinIcon,
  PaperAirplaneIcon 
} from '@heroicons/react/24/outline';
import { sendWhatsAppMessage } from '@/utils/whatsappService';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    sector: 'MÉDICAL & FLUIDES',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendWhatsAppMessage('devis', {
      clientName: formData.name,
      serviceName: formData.sector,
      description: `${formData.message} (Contact email: ${formData.email})`
    });
  };

  return (
    // Conservation du pt-32 exact pour garder l'espace en haut
    <main className="bg-white pt-32 pb-20 overflow-x-hidden">
      
      {/* 1. HEADER D'IMPACT - TAILLES FLUIDES */}
      <section className="max-w-7xl mx-auto px-6 mb-24">
        <div className="relative border-l-[8px] md:border-l-[12px] border-[#0a192f] pl-6 md:pl-8">
          <motion.div 
            initial={{ height: 0 }}
            animate={{ height: '100%' }}
            transition={{ duration: 0.8 }}
            className="absolute -left-[8px] md:-left-[12px] top-0 w-[30px] md:w-[40px] bg-[#2683c6] opacity-20"
          />
          <span className="text-[#2683c6] text-[10px] font-black uppercase tracking-[0.5em] mb-4 block">
            Département Liaison
          </span>
          {/* text-5xl sur mobile pour éviter que ça ne se cache, et text-9xl sur desktop */}
          <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black text-[#0a192f] tracking-tighter uppercase italic leading-[0.9] md:leading-[0.8] break-words">
            Engager la <br/> 
            <span className="text-[#2683c6] inline-block mt-2 md:mt-0">Connexion</span>
          </h1>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20">
        
        {/* 2. FORMULAIRE TECHNIQUE */}
        <div className="lg:col-span-7 order-2 lg:order-1">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-[#f8f9fa] p-8 md:p-12 border border-zinc-100 relative group"
          >
            <div className="absolute top-0 left-0 w-2 h-16 bg-[#2683c6] group-focus-within:h-full transition-all duration-700 ease-in-out" />
            
            <h2 className="text-2xl font-black text-[#0a192f] uppercase italic mb-10 tracking-tighter">
              Protocole de demande d'expertise
            </h2>

            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="relative group/field">
                  <label className="text-[9px] font-black uppercase tracking-widest text-zinc-400 mb-2 block group-focus-within/field:text-[#2683c6] transition-colors">
                    Identité / Organisation
                  </label>
                  <input 
                    type="text" 
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-transparent border-b-2 border-zinc-200 px-0 py-3 text-sm font-bold text-[#0a192f] focus:outline-none focus:border-[#2683c6] transition-all" 
                    placeholder="NOM COMPLET" 
                  />
                </div>
                <div className="relative group/field">
                  <label className="text-[9px] font-black uppercase tracking-widest text-zinc-400 mb-2 block group-focus-within/field:text-[#2683c6] transition-colors">
                    Canal de réponse
                  </label>
                  <input 
                    type="email" 
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full bg-transparent border-b-2 border-zinc-200 px-0 py-3 text-sm font-bold text-[#0a192f] focus:outline-none focus:border-[#2683c6] transition-all" 
                    placeholder="EMAIL PROFESSIONNEL" 
                  />
                </div>
              </div>

              <div className="relative group/field">
                <label className="text-[9px] font-black uppercase tracking-widest text-zinc-400 mb-2 block group-focus-within/field:text-[#2683c6] transition-colors">
                  Secteur d'activité concerné
                </label>
                <select 
                  value={formData.sector}
                  onChange={(e) => setFormData({...formData, sector: e.target.value})}
                  className="w-full bg-transparent border-b-2 border-zinc-200 px-0 py-3 text-sm font-bold text-[#0a192f] focus:outline-none focus:border-[#2683c6] appearance-none transition-all cursor-pointer"
                >
                  <option>MÉDICAL & FLUIDES</option>
                  <option>SÉCURITÉ INCENDIE</option>
                  <option>SOUDAGE INDUSTRIEL</option>
                  <option>FORMATION & AUDIT</option>
                </select>
              </div>

              <div className="relative group/field">
                <label className="text-[9px] font-black uppercase tracking-widest text-zinc-400 mb-2 block group-focus-within/field:text-[#2683c6] transition-colors">
                  Cahier des charges / Message
                </label>
                <textarea 
                  rows={4} 
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full bg-transparent border-b-2 border-zinc-200 px-0 py-3 text-sm font-bold text-[#0a192f] focus:outline-none focus:border-[#2683c6] transition-all resize-none" 
                  placeholder="DÉTAILLEZ VOTRE PROJET..." 
                />
              </div>

              <button 
                type="submit"
                className="w-full md:w-auto group relative flex items-center justify-center md:justify-start gap-4 bg-[#0a192f] text-white px-10 py-5 text-[10px] font-black uppercase tracking-[0.3em] overflow-hidden transition-all hover:bg-[#2683c6]"
              >
                <span className="relative z-10">Transmettre le dossier</span>
                <PaperAirplaneIcon className="w-4 h-4 relative z-10 transition-transform group-hover:translate-x-2 group-hover:-translate-y-1" />
                <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </button>
            </form>
          </motion.div>
        </div>

        {/* 3. INFOS & MAP */}
        <div className="lg:col-span-5 space-y-12 order-1 lg:order-2">
          <div className="space-y-8">
            <h3 className="text-[10px] font-black uppercase tracking-[0.5em] text-[#2683c6] border-b border-zinc-100 pb-4">
              Points d'accès
            </h3>
            
            <div className="flex gap-6 items-start group">
              <div className="bg-[#f8f9fa] p-4 border border-zinc-100 group-hover:border-[#2683c6]/40 transition-colors shrink-0">
                <MapPinIcon className="w-6 h-6 text-[#0a192f]" />
              </div>
              <div>
                <p className="text-[9px] font-black uppercase tracking-widest text-zinc-400 mb-1">Siège Régional</p>
                <p className="text-[#0a192f] font-bold text-sm uppercase italic">Deido, Douala, Cameroun</p>
              </div>
            </div>

            <div className="flex gap-6 items-start group">
              <div className="bg-[#f8f9fa] p-4 border border-zinc-100 group-hover:border-[#2683c6]/40 transition-colors shrink-0">
                <PhoneIcon className="w-6 h-6 text-[#0a192f]" />
              </div>
              <div>
                <p className="text-[9px] font-black uppercase tracking-widest text-zinc-400 mb-1">Ligne Directe (WhatsApp)</p>
                <p className="text-[#0a192f] font-bold text-lg">+237 677 09 20 43</p>
              </div>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative w-full aspect-square border-4 md:border-8 border-[#0a192f] overflow-hidden bg-zinc-200 grayscale group shadow-2xl shadow-[#0a192f]/10"
          >
            <div className="absolute inset-0 bg-[#2683c6]/10 z-10 pointer-events-none group-hover:opacity-0 transition-opacity duration-700" />
            
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3979.7963364953457!2d9.702847274945037!3d4.061732695912066!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1061127e7b75883d%3A0xc6d9595503259b3!2sDeido%2C%20Douala!5e0!3m2!1sfr!2scm!4v1709736450000!5m2!1sfr!2scm" 
              width="100%" 
              height="100%" 
              style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) brightness(95%) contrast(90%)' }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            />

            <div className="absolute top-4 right-4 z-20 bg-[#0a192f] text-white text-[8px] font-black px-2 py-1 uppercase tracking-tighter">
              Secteur Deido
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4. DÉTAIL DE FIN */}
      <div className="max-w-7xl mx-auto px-6 mt-24">
        <div className="w-full h-[1px] bg-zinc-100 relative overflow-hidden">
          <motion.div 
            initial={{ left: '-100%' }}
            whileInView={{ left: '0%' }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute top-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#2683c6] to-transparent" 
          />
          <div className="absolute -top-1 right-0 w-2 h-2 bg-[#0a192f] rotate-45" />
        </div>
      </div>
    </main>
  );
}