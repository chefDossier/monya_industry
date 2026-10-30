'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { PRODUCTS, CATEGORIES } from '../../datas/product';
import ProductModal from './ProductModal';
import { Product } from '@/types/product';

// Optimisation Cloudinary : On génère une URL légère dès le départ
const getOptimizedUrl = (url: string) => {
  if (!url.includes('cloudinary.com')) return url;
  return url.replace('/upload/', '/upload/f_auto,q_auto,w_800/');
};

export default function ProductCatalog() {
  const [activeTab, setActiveTab] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const containerRef = useRef<HTMLElement>(null);

  const filteredProducts = activeTab === 'all' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeTab);

  return (
    <section ref={containerRef} className="bg-white min-h-screen relative pt-16 custom-scrollbar">
      
      <ProductModal 
        product={selectedProduct} 
        onClose={() => setSelectedProduct(null)} 
      />

      {/* Header de Section */}
      <div className="max-w-7xl mx-auto px-6 pt-20 mb-12">
        <motion.h2 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-black text-[#0a192f] tracking-tighter"
        >
          Solutions <span className="text-[#2589b0]">Industrielles</span>
        </motion.h2>
        <div className="mt-4 h-1.5 w-12 bg-[#2589b0]" /> 
      </div>

      {/* FILTRE */}
      <div className="sticky top-[60px] z-40 mb-20 w-full border-y border-zinc-100 bg-white/70 backdrop-blur-2xl">
        <div className="max-w-7xl mx-auto px-6 relative overflow-hidden">
          <div className="flex items-center justify-between py-4 overflow-x-auto no-scrollbar scroll-smooth">
            <div className="flex items-center gap-2 min-w-max">
              {CATEGORIES.map((cat) => {
                const isActive = activeTab === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setActiveTab(cat.id)}
                    className="relative px-6 py-3 transition-all duration-500 group"
                  >
                    <span className={`relative z-10 text-[10px] font-black uppercase tracking-[0.2em] transition-colors duration-300 ${
                      isActive ? 'text-white' : 'text-[#0a192f]/50 group-hover:text-[#0a192f]'
                    }`}>
                      {cat.label}
                    </span>
                    {isActive && (
                      <motion.div
                        layoutId="activePillFull"
                        className="absolute inset-0 bg-[#0a192f]"
                        transition={{ type: "spring", bounce: 0, duration: 0.4 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
            <div className="hidden md:flex items-center gap-4 text-[#2589b0]/40 ml-10 border-l border-zinc-100 pl-8">
              <span className="text-[9px] font-black uppercase tracking-widest italic">
                {filteredProducts.length} Références
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* GRILLE DE PRODUITS */}
      <div className="max-w-7xl mx-auto px-6 pb-32">
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          <AnimatePresence mode='popLayout'>
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="group cursor-pointer"
                onClick={() => setSelectedProduct(product)}
              >
                {/* Conteneur d'image avec Lazy Loading */}
                <div className="relative aspect-[4/5] overflow-hidden bg-zinc-50 border border-zinc-100 transition-all duration-700 group-hover:shadow-xl">
                  
                  <Image
                    src={getOptimizedUrl(product.image)}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-1000 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    // Les 3 premières images chargent immédiatement, les autres en lazy loading
                    priority={index < 3}
                    loading={index < 3 ? undefined : "lazy"}
                    unoptimized={true} // Évite le timeout du serveur Next.js
                  />

                  {/* Overlay subtil au hover (n'empêche pas l'image de charger) */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a192f]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
                </div>

                <div className="mt-8 px-1">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="h-[2px] w-6 bg-[#2589b0]" />
                    <span className="text-[9px] font-black uppercase tracking-widest text-[#2589b0]">
                      {product.categoryLabel}
                    </span>
                  </div>
                  <h3 className="text-2xl font-black text-[#0a192f] leading-none uppercase italic tracking-tighter group-hover:text-[#2589b0] transition-colors duration-300 mb-4">
                    {product.name}
                  </h3>
                  <p className="text-zinc-500 text-sm leading-relaxed line-clamp-2 mb-8 border-l border-zinc-100 pl-4">
                    {product.description}
                  </p>
                  <div className="flex items-center justify-between pt-6 border-t border-zinc-100">
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#0a192f]/40 group-hover:text-[#0a192f]">
                      Fiche technique
                    </span>
                    <div className="w-10 h-10 bg-zinc-100 flex items-center justify-center text-[#0a192f] group-hover:bg-[#2589b0] group-hover:text-white transition-all duration-300">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}