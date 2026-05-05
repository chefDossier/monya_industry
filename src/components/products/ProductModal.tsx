'use client';

import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { XMarkIcon, DocumentArrowDownIcon, BuildingOfficeIcon, CheckCircleIcon } from '@heroicons/react/24/outline';
import { Product } from '@/types/product';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

const ProductModal: React.FC<ProductModalProps> = ({ product, onClose }) => {
  
  useEffect(() => {
    if (product) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [product]);

  // Fonction de redirection WhatsApp
  const handleWhatsAppRedirect = () => {
    if (!product) return;

    // Remplace par ton vrai numéro (format international sans le +)
    const phoneNumber = "+237677092043"; 
    const message = `Bonjour Monya Industrie, je souhaite obtenir un devis pour le produit suivant : ${product.name}.`;
    
    // Encodage du message pour l'URL
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

    window.open(whatsappUrl, '_blank');
  };

  if (!product) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-0 md:p-6"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="bg-white w-full h-full md:h-auto md:max-w-6xl shadow-2xl relative overflow-y-auto md:overflow-hidden border-none md:border md:border-zinc-200"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Bouton Fermer */}
          <button 
            onClick={onClose} 
            className="absolute top-0 right-0 p-4 bg-[#0a192f] text-white hover:bg-[#2589b0] transition-colors z-[110]"
          >
            <XMarkIcon className="w-6 h-6 md:w-5 md:h-5" />
          </button>

          <div className="flex flex-col md:flex-row min-h-full md:min-h-[600px]">
            
            {/* 1. Zone Image */}
            <div className="w-full md:w-[45%] bg-[#fcfcfc] flex flex-col border-b md:border-b-0 md:border-r border-zinc-100">
              <div className="relative w-full aspect-square overflow-hidden group border-b border-zinc-100">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 45vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a192f]/5 to-transparent pointer-events-none" />
              </div>

              {/* MENTIONS BAS DE PAGE */}
              <div className="p-6 md:p-8 flex flex-wrap items-center gap-x-8 gap-y-3">
                <div className="flex items-center gap-2">
                  <BuildingOfficeIcon className="w-4 h-4 text-[#2589b0]" />
                  <span className="text-[10px] font-black uppercase tracking-[0.15em] text-[#0a192f] whitespace-nowrap">
                    Made in CEMAC
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircleIcon className="w-4 h-4 text-[#2589b0]" />
                  <span className="text-[10px] font-black uppercase tracking-[0.15em] text-[#0a192f] whitespace-nowrap">
                    Normes ISO Industrielles
                  </span>
                </div>
              </div>
            </div>

            {/* 2. Zone Détails */}
            <div className="w-full md:w-[55%] p-8 md:p-12 flex flex-col bg-white">
              <div className="mb-10">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-[2px] bg-[#2589b0]" />
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#2589b0]">
                    {product.categoryLabel}
                  </span>
                </div>
                <h3 className="text-4xl md:text-6xl font-black text-[#0a192f] tracking-tighter uppercase italic leading-[0.8] mt-2">
                  {product.name}
                </h3>
              </div>

              <div className="space-y-12">
                <p className="text-zinc-500 text-base md:text-lg leading-relaxed border-l-4 border-zinc-100 pl-6 italic">
                  {product.description}
                </p>

                <div>
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-[#0a192f]/30 mb-6">
                    Spécifications Techniques
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {product.features.map((feature, index) => (
                      <div key={index} className="flex items-center gap-4 p-4 bg-zinc-50 border border-zinc-100 transition-all hover:bg-white hover:border-[#2589b0]/40 group">
                        <div className="w-2 h-2 bg-[#2589b0] rotate-45 group-hover:rotate-90 transition-transform" />
                        <span className="text-[11px] font-black uppercase tracking-tight text-[#0a192f]">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* ACTIONS */}
              <div className="flex flex-col sm:flex-row items-stretch gap-4 mt-auto pt-12 border-t border-zinc-100">
                {/* BOUTON MODIFIÉ ICI */}
                <button 
                  onClick={handleWhatsAppRedirect}
                  className="flex-1 bg-[#0a192f] text-white py-5 px-8 text-[11px] font-black uppercase tracking-[0.2em] hover:bg-[#2589b0] transition-all duration-300 shadow-xl shadow-[#0a192f]/10 active:scale-[0.98]"
                >
                  Demander un devis
                </button>
                
                <button className="flex items-center justify-center gap-3 bg-white text-[#0a192f] px-10 py-5 text-[11px] font-black uppercase tracking-[0.2em] hover:bg-zinc-50 transition-all border-2 border-zinc-100 active:scale-[0.98]">
                  <DocumentArrowDownIcon className="w-5 h-5" />
                  Fiche Technique
                </button>
              </div>
            </div>

          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ProductModal;