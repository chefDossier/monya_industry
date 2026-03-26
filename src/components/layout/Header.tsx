"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Bars3BottomRightIcon, XMarkIcon } from '@heroicons/react/24/outline';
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

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  const isWhiteMode = isHeroPage && !scrolled;
  const textColor = isWhiteMode ? 'text-white' : 'text-[#0a192f]';
  const borderColor = isWhiteMode ? 'border-white/20' : 'border-[#0a192f]/10';
  const logoSrc = isWhiteMode ? '/logo/monya-white.png' : '/logo/monya-logo.png';

  return (
    <header className={`fixed top-0 z-[100] w-full transition-all duration-700 ${
      scrolled ? 'bg-white/80 backdrop-blur-xl py-3 shadow-sm' : 'bg-transparent py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        
        {/* LOGO */}
        <Link href="/" className="flex items-center gap-3 group shrink-0">
          <div className="relative">
            <div className={`p-1.5 border-[1px] transition-all duration-500 ${borderColor} group-hover:border-[#2683c6]/50`}>
              <img src={logoSrc} alt="Monya" className="h-8 w-auto object-contain transition-transform duration-500 group-hover:scale-105" />
            </div>
            <div className="absolute -top-[1px] -left-[1px] w-1.5 h-1.5 bg-[#2683c6]" />
            <div className={`absolute -bottom-[1px] -right-[1px] w-1.5 h-1.5 transition-colors duration-500 ${isWhiteMode ? 'bg-white' : 'bg-[#1d6686]'}`} />
          </div>
          <div className="flex flex-col border-l border-white/10 pl-3">
            <span className={`text-xl font-bold tracking-tighter uppercase italic leading-none ${textColor}`}>
              Monya<span className="text-[#2683c6]">.</span>
            </span>
            <span className={`text-[7px] font-medium uppercase tracking-[0.4em] mt-1 opacity-50 ${textColor}`}>
              Industrie
            </span>
          </div>
        </Link>

        {/* NAV DESKTOP */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`relative text-[9px] font-bold uppercase tracking-[0.15em] transition-colors duration-300 ${isActive ? 'text-[#2683c6]' : textColor} hover:text-[#2683c6]`}
              >
                {link.name}
                {isActive && (
                  <motion.span 
                    layoutId="activeDot"
                    className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-1 h-1 bg-[#2683c6] rounded-full"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* ACTIONS */}
        <div className="flex items-center gap-5">
          <button 
            onClick={() => sendWhatsAppMessage('devis', { clientName: "Visiteur" })}
            className={`hidden sm:block px-6 py-2.5 text-[9px] font-bold uppercase tracking-widest transition-all rounded-sm ${
              isWhiteMode ? 'bg-white text-[#0a192f] hover:bg-[#2683c6] hover:text-white' : 'bg-[#0a192f] text-white hover:bg-[#2683c6]'
            }`}
          >
            Audit Pro
          </button>
          <button onClick={() => setIsOpen(true)} className="group p-2 flex items-center gap-3 transition-colors">
            <span className={`hidden lg:block text-[8px] font-bold uppercase tracking-[0.3em] opacity-40 group-hover:opacity-100 group-hover:text-[#2683c6] transition-all ${textColor}`}>Menu</span>
            <Bars3BottomRightIcon className={`w-7 h-7 stroke-1 transition-colors duration-500 group-hover:text-[#2683c6] ${textColor}`} />
          </button>
        </div>
      </div>

      {/* OVERLAY MOBILE */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-[#0a192f]/98 backdrop-blur-md flex flex-col h-screen w-screen overflow-hidden"
          >
            {/* Header Overlay */}
            <div className="flex justify-between items-center p-8 shrink-0">
               <div className="h-8 flex items-center gap-3 opacity-60">
                 <img src="/logo/monya-white.png" alt="Monya" className="h-full object-contain" />
                 <span className="text-white text-[8px] font-bold uppercase tracking-[0.5em] italic border-l border-white/20 pl-3">Industrie</span>
               </div>
               <button onClick={() => setIsOpen(false)} className="group flex items-center gap-3">
                 <span className="text-white text-[8px] font-bold uppercase tracking-widest opacity-40 group-hover:opacity-100 transition-all">Fermer</span>
                 <div className="p-2 border border-white/10 group-hover:border-[#2683c6]/50 transition-all">
                    <XMarkIcon className="w-6 h-6 text-white group-hover:text-[#2683c6] transition-colors duration-500" />
                 </div>
               </button>
            </div>

            {/* Navigation centrale */}
            <div className="flex-1 overflow-y-auto px-10 pb-40 flex flex-col justify-center">
              <div className="flex flex-col gap-6">
                {navLinks.map((link, i) => {
                  const isActive = pathname === link.href;
                  return (
                    <motion.div key={link.name} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
                      <Link href={link.href} onClick={() => setIsOpen(false)}
                        className={`relative text-3xl sm:text-5xl font-light uppercase tracking-tighter transition-all inline-flex items-center
                          ${isActive ? 'text-[#2683c6] pl-6' : 'text-white/60 hover:text-white hover:pl-6'}`}
                      >
                        {isActive && (
                          <motion.span 
                            layoutId="activeDotMobile"
                            className="absolute left-0 w-2 h-2 bg-[#2683c6] rounded-full"
                          />
                        )}
                        {link.name}
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Pied de page furtif */}
            <div className="absolute bottom-8 left-8 right-8 flex flex-col gap-6">
              <div className="flex justify-between items-end border-t border-white/5 pt-6">
                <div className="flex flex-col gap-1">
                  <span className="text-[#2683c6] text-[7px] font-black uppercase tracking-[0.3em]">Support</span>
                  <span className="text-white/80 text-xs font-medium">+237 677 092 043</span>
                </div>
                <div className="flex flex-col gap-1 text-right">
                  <span className="text-[#2683c6] text-[7px] font-black uppercase tracking-[0.3em]">Hq Region</span>
                  <span className="text-white/40 text-[9px] font-medium uppercase tracking-tighter">Douala, CM — BP 8838</span>
                </div>
              </div>
              
              <div className="flex justify-between items-center opacity-20">
                <div className="h-[1px] flex-1 bg-white" />
                <span className="px-4 text-[6px] text-white uppercase tracking-[1em] whitespace-nowrap">Monya Industrie</span>
                <div className="h-[1px] flex-1 bg-white" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}