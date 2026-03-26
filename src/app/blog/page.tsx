'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BLOG_POSTS } from '@/datas/blog';
import { BlogCard } from '@/components/blog/BlogCard';

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState('Tous');

  // Filtrage mémorisé pour des performances optimales
  const filteredPosts = useMemo(() => {
    if (activeCategory === 'Tous') return BLOG_POSTS;
    return BLOG_POSTS.filter(post => post.category === activeCategory);
  }, [activeCategory]);

  // Extraction dynamique des catégories (optionnel, mais plus robuste)
  const categories = ['Tous', 'Médical', 'Sécurité', 'Soudage', 'Formations'];

  return (
    <main className="bg-white pt-32 pb-20 overflow-x-hidden">
      
      {/* 1. HEADER IMPACT - Style Industriel */}
      <section className="max-w-7xl mx-auto px-6 mb-24">
        <div className="border-l-[12px] border-[#0a192f] pl-8 relative">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: '40px' }}
            className="absolute -left-[12px] top-0 h-full bg-[#2589b0] opacity-50"
          />
          <span className="text-[#2589b0] text-[10px] font-black uppercase tracking-[0.4em] mb-4 block">
            Centre de Ressources
          </span>
          <h1 className="text-6xl md:text-9xl font-black text-[#0a192f] tracking-tighter uppercase italic leading-[0.8]">
            L'Actualité <br/> <span className="text-[#2589b0]">Technique</span>
          </h1>
        </div>
      </section>

      {/* 2. FILTRES - Navigation par catégorie */}
      <section className="max-w-7xl mx-auto px-6 mb-16 flex flex-wrap gap-3">
        {categories.map((cat) => (
          <button 
            key={cat} 
            onClick={() => setActiveCategory(cat)}
            className={`px-8 py-3 text-[10px] font-black uppercase tracking-widest transition-all duration-500 border-2 ${
              activeCategory === cat 
                ? 'bg-[#0a192f] border-[#0a192f] text-white shadow-xl' 
                : 'bg-white border-zinc-100 text-zinc-400 hover:border-[#0a192f] hover:text-[#0a192f]'
            }`}
          >
            {cat}
          </button>
        ))}
      </section>

      {/* 3. GRILLE D'ARTICLES - Filtrage avec AnimatePresence */}
      <section className="max-w-7xl mx-auto px-6 min-h-[600px]">
        {/* Grille standard sans motion.div parent pour éviter les conflits d'animation */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          <AnimatePresence mode="popLayout">
            {filteredPosts.map((post, index) => (
              <BlogCard 
                key={post.id} // Indispensable pour AnimatePresence
                post={post} 
                index={index} 
              />
            ))}
          </AnimatePresence>
        </div>
        
        {/* État vide si aucune correspondance */}
        <AnimatePresence>
          {filteredPosts.length === 0 && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="py-32 text-center border-2 border-dashed border-zinc-100 rounded-sm"
            >
              <p className="text-zinc-400 font-bold uppercase text-xs tracking-[0.3em]">
                Aucun article répertorié sous "{activeCategory.toLowerCase()}"
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* 4. NEWSLETTER - Bloc de Rassurance */}
      <section className="max-w-7xl mx-auto px-6 mt-32">
        <div className="bg-[#f8f9fa] p-12 md:p-20 flex flex-col md:flex-row items-center justify-between border border-zinc-100 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-2 h-full bg-[#2589b0]" />
          <div className="absolute top-0 right-0 w-64 h-64 bg-zinc-200/20 rounded-full blur-3xl -translate-y-32 translate-x-32" />
          
          <div className="max-w-xl mb-12 md:mb-0 relative z-10">
            <h2 className="text-4xl font-black text-[#0a192f] uppercase italic tracking-tighter mb-6 leading-none">
              Restez informé des <br/> évolutions normatives
            </h2>
            <div className="flex items-center gap-4">
               <div className="w-8 h-[2px] bg-[#2589b0]" />
               <p className="text-zinc-500 text-sm italic">
                Recevez nos rapports de sécurité et veilles techniques.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row w-full md:w-auto gap-4 relative z-10">
            <input 
              type="email" 
              placeholder="VOTRE EMAIL PROFESSIONNEL" 
              className="bg-white border border-zinc-200 px-8 py-5 text-[10px] font-bold uppercase tracking-widest focus:outline-none focus:border-[#2589b0] focus:ring-1 focus:ring-[#2589b0] w-full md:w-96 transition-all placeholder:text-zinc-300"
            />
            <button className="bg-[#0a192f] text-white px-10 py-5 text-[10px] font-black uppercase tracking-widest hover:bg-[#2589b0] transition-all active:scale-95 shadow-xl">
              S'inscrire
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}