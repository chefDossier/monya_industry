"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Bars3BottomRightIcon, XMarkIcon } from '@heroicons/react/24/outline';
// Import du service WhatsApp (assure-toi que le chemin est correct selon ton projet)
import { sendWhatsAppMessage } from '@/utils/whatsappService';

const navLinks = [
  { name: 'Accueil', href: '/' },
  { name: 'À propos de nous', href: '/a-propos' },
  { name: 'Produits', href: '/products' },
  { name: 'Services', href: '/services' },
  { name: 'Blog', href: '/blog' },
  { name: 'Contact', href: '/contact' },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  const isHeroPage = pathname === '/' || pathname === '/a-propos' || pathname === '/products';

  // Gestion du scroll pour le header
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // EMPECHER LE SCROLL QUAND LE MENU EST OUVERT
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const isWhiteMode = isHeroPage && !scrolled;
  const textColor = isWhiteMode ? 'text-white' : 'text-[#0a192f]';
  const borderColor = isWhiteMode ? 'border-white/40' : (scrolled ? 'border-[#1d6686]' : 'border-[#0a192f]');
  const logoSrc = isWhiteMode ? '/logo/monya-white.png' : '/logo/monya-logo.png';

  return (
    <header className={`fixed top-0 z-[100] w-full transition-all duration-500 ${
      scrolled ? 'bg-white/95 backdrop-blur-md py-4 shadow-xl' : 'bg-transparent py-8'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        
        {/* 1. LOGO & BRANDING */}
        <Link href="/" className="flex items-center gap-4 group shrink-0">
          <div className="relative">
            <div className={`p-1 border-2 transition-colors duration-500 ${borderColor}`}>
              <img src={logoSrc} alt="Monya" className="h-10 w-auto object-contain transition-all duration-500 group-hover:scale-105" />
            </div>
            <div className="absolute -top-1 -left-1 w-2 h-2 bg-[#2683c6]" />
            <div className={`absolute -bottom-1 -right-1 w-2 h-2 transition-colors duration-500 ${isWhiteMode ? 'bg-white' : 'bg-[#1d6686]'}`} />
          </div>
          <div className={`flex flex-col border-l transition-colors duration-500 pl-4 ${isWhiteMode ? 'border-white/20' : 'border-zinc-200'}`}>
            <span className={`text-2xl font-black tracking-[-0.05em] leading-none uppercase italic transition-colors duration-500 ${textColor}`}>
              Monya<span className="text-[#2683c6]">.</span>
            </span>
            <span className={`text-[8px] font-black uppercase tracking-[0.5em] leading-none mt-1 transition-colors duration-500 ${isWhiteMode ? 'text-white/60' : 'text-zinc-400'}`}>
              Industry
            </span>
          </div>
        </Link>

        {/* 2. NAVIGATION DESKTOP */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-10">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`group relative py-2 text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-300 whitespace-nowrap 
                  ${isActive ? 'text-[#2683c6]' : textColor} hover:text-[#2683c6]`}
              >
                {link.name}

                <AnimatePresence>
                  {isActive && (
                    <motion.div 
                      className="absolute -bottom-2 left-0 w-full flex flex-col items-center"
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                    >
                      <span className="text-[#2683c6] text-[10px] leading-none mb-[-2px]">▲</span>
                      <div className="w-full h-[3px] bg-[#2683c6]" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </Link>
            );
          })}
        </nav>

        {/* 3. ACTIONS AVEC CONNEXION WHATSAPP */}
        <div className="flex items-center gap-6 xl:gap-10">
          <button 
            onClick={() => sendWhatsAppMessage('devis', { 
              clientName: "Visiteur Site", 
              serviceName: "Audit Technique", 
              description: "Demande d'audit technique complet" 
            })}
            className={`hidden sm:block px-8 py-3 text-[10px] font-black uppercase tracking-[0.2em] transition-all shadow-lg active:scale-95 ${
              isWhiteMode ? 'bg-white text-[#0a192f] hover:bg-[#2683c6] hover:text-white' : 'bg-[#0a192f] text-white hover:bg-[#2683c6]'
            }`}
          >
            Audit Technique
          </button>

          <button onClick={() => setIsOpen(true)} className={`p-2 transition-colors duration-500 flex items-center gap-2 ${textColor} hover:text-[#2683c6]`}>
            <span className={`hidden lg:block text-[9px] font-black uppercase tracking-widest transition-colors ${isWhiteMode ? 'text-white/60' : 'text-zinc-400'}`}>Menu</span>
            <Bars3BottomRightIcon className="w-8 h-8 stroke-2" />
          </button>
        </div>
      </div>

      {/* OVERLAY MOBILE */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ x: '100%' }} 
            animate={{ x: 0 }} 
            exit={{ x: '100%' }} 
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[200] bg-[#0a192f] flex flex-col p-10 justify-between h-screen w-screen overflow-y-auto"
          >
            <div className="flex justify-between items-center shrink-0">
               <div className="h-10 border border-white/20 p-1 flex items-center gap-2">
                 <img src="/logo/monya-white.png" alt="Monya" className="h-full object-contain" />
                 <span className="text-white text-xs font-black uppercase tracking-[0.4em] italic border-l border-white/20 pl-2">Industry</span>
               </div>
               <button onClick={() => setIsOpen(false)} className="text-white p-2 border border-white/10 hover:bg-white hover:text-[#0a192f] transition-all">
                 <XMarkIcon className="w-8 h-8" />
               </button>
            </div>

            <div className="flex flex-col gap-6 my-10">
              {navLinks.map((link, i) => {
                const isActive = pathname === link.href;
                return (
                  <motion.div key={link.name} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}>
                    <Link href={link.href} onClick={() => setIsOpen(false)}
                      className={`text-4xl md:text-6xl font-black uppercase italic tracking-tighter transition-all flex flex-col
                        ${isActive ? 'text-[#2683c6]' : 'text-white'}`}
                    >
                      <div className="flex items-center gap-4">
                        {link.name}<span className="text-[#2683c6]">.</span>
                      </div>
                      {isActive && (
                        <motion.div 
                          layoutId="activeTabMobile"
                          className="h-[4px] bg-[#2683c6] mt-2 w-24"
                          initial={{ width: 0 }}
                          animate={{ width: 96 }}
                        />
                      )}
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            {/* Infos de contact réelles (Douala, BP 8838) */}
            <div className="grid grid-cols-2 gap-10 border-t border-white/10 pt-10 shrink-0">
              <div className="text-white font-bold tracking-tighter">
                <p className="text-[#2683c6] text-[10px] uppercase mb-2 font-black tracking-widest">Contact</p>
                <p className="text-sm md:text-base">+237 677 092 043</p>
              </div>
              <div className="text-right text-white font-bold tracking-tighter">
                <p className="text-[#2683c6] text-[10px] uppercase mb-2 font-black tracking-widest">Base</p>
                <p className="italic uppercase text-[10px] md:text-xs">Douala, CM (BP 8838)</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}