'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BLOG_POSTS } from '@/datas/blog';
import { BlogCard } from '@/components/blog/BlogCard';

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState('Tous');

  const filteredPosts = useMemo(() => {
    if (activeCategory === 'Tous') return BLOG_POSTS;
    return BLOG_POSTS.filter(post => post.category === activeCategory);
  }, [activeCategory]);

  const categories = ['Tous', 'Médical', 'Sécurité', 'Soudage', 'Formations'];

  return (
    <main className="bg-white pt-32 pb-20 overflow-x-hidden">
      
      {/* 1. HEADER IMPACT - Ajustement de la taille du texte sur mobile */}
      <section className="max-w-7xl mx-auto px-6 mb-16 md:mb-24">
        <div className="border-l-[8px] md:border-l-[12px] border-[#0a192f] pl-6 md:pl-8 relative">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: '40px' }}
            className="absolute -left-[8px] md:-left-[12px] top-0 h-full bg-[#2589b0] opacity-50"
          />
          <span className="text-[#2589b0] text-[9px] md:text-[10px] font-black uppercase tracking-[0.3em] md:tracking-[0.4em] mb-4 block">
            Centre de Ressources
          </span>
          {/* text-4xl sur petit mobile pour éviter de couper le titre */}
          <h1 className="text-4xl sm:text-6xl md:text-9xl font-black text-[#0a192f] tracking-tighter uppercase italic leading-[0.9] md:leading-[0.8] break-words md:break-normal">
            L'Actualité <br/> <span className="text-[#2589b0]">Technique</span>
          </h1>
        </div>
      </section>

      {/* 2. FILTRES - Défilement horizontal sur mobile si trop de catégories */}
      <section className="max-w-7xl mx-auto px-6 mb-12 md:mb-16">
        <div className="flex flex-wrap md:flex-row gap-3">
          {categories.map((cat) => (
            <button 
              key={cat} 
              onClick={() => setActiveCategory(cat)}
              className={`flex-1 sm:flex-none text-center px-4 sm:px-8 py-3 text-[9px] md:text-[10px] font-black uppercase tracking-widest transition-all duration-500 border-2 ${
                activeCategory === cat 
                  ? 'bg-[#0a192f] border-[#0a192f] text-white shadow-xl' 
                  : 'bg-white border-zinc-100 text-zinc-400 hover:border-[#0a192f] hover:text-[#0a192f]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* 3. GRILLE D'ARTICLES */}
      <section className="max-w-7xl mx-auto px-6 min-h-[400px] md:min-h-[600px]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          <AnimatePresence mode="popLayout">
            {filteredPosts.map((post, index) => (
              <BlogCard 
                key={post.id} 
                post={post} 
                index={index} 
              />
            ))}
          </AnimatePresence>
        </div>
        
        <AnimatePresence>
          {filteredPosts.length === 0 && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="py-20 md:py-32 text-center border-2 border-dashed border-zinc-100 rounded-sm"
            >
              <p className="text-zinc-400 font-bold uppercase text-[10px] md:text-xs tracking-[0.2em] md:tracking-[0.3em] px-4">
                Aucun article répertorié sous "{activeCategory.toLowerCase()}"
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* 4. NEWSLETTER - Adaptabilité du flex et des paddings */}
      <section className="max-w-7xl mx-auto px-6 mt-24 md:mt-32">
        <div className="bg-[#f8f9fa] p-8 md:p-20 flex flex-col lg:flex-row items-start lg:items-center justify-between border border-zinc-100 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-2 h-full bg-[#2589b0]" />
          
          <div className="max-w-xl mb-10 lg:mb-0 relative z-10">
            <h2 className="text-3xl md:text-4xl font-black text-[#0a192f] uppercase italic tracking-tighter mb-6 leading-[1.1] md:leading-none">
              Restez informé des <br className="hidden md:block" /> évolutions normatives
            </h2>
            <div className="flex items-center gap-4">
               <div className="w-8 h-[2px] bg-[#2589b0]" />
               <p className="text-zinc-500 text-xs md:text-sm italic">
                 Recevez nos rapports de sécurité et veilles techniques.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row w-full lg:w-auto gap-4 relative z-10">
            <input 
              type="email" 
              placeholder="VOTRE EMAIL PROFESSIONNEL" 
              className="bg-white border border-zinc-200 px-6 md:px-8 py-4 md:py-5 text-[10px] font-bold uppercase tracking-widest focus:outline-none focus:border-[#2589b0] w-full lg:w-80 xl:w-96 transition-all placeholder:text-zinc-300"
            />
            <button className="bg-[#0a192f] text-white px-8 md:px-10 py-4 md:py-5 text-[10px] font-black uppercase tracking-widest hover:bg-[#2589b0] transition-all active:scale-95 shadow-xl whitespace-nowrap">
              S'inscrire
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}