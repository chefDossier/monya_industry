'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRightIcon } from '@heroicons/react/24/outline';
import { BlogPost } from '@/types/blog';

export const BlogCard = ({ post, index }: { post: BlogPost; index: number }) => {
  return (
    <motion.div
      // 1. STABILITÉ : Key et layout pour éviter les disparitions au filtrage/retour
      key={`post-${post.id}`}
      layout
      
      // 2. NAVIGATION BACK FIX : initial={false} force l'affichage si déjà en cache
      initial={false}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      
      // 3. APPARITION INITIALE : style + whileInView pour le premier chargement
      style={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      
      transition={{ 
        duration: 0.5, 
        delay: index * 0.05,
        ease: [0.215, 0.61, 0.355, 1] 
      }}
      className="group relative bg-white border border-zinc-100 flex flex-col h-full"
    >
      {/* Zone Image */}
      <div className="relative aspect-[16/10] overflow-hidden bg-zinc-100">
        <Image 
          src={post.image} 
          alt={post.title} 
          fill 
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          priority={index < 3}
        />
        <div className="absolute inset-0 bg-[#0a192f]/0 group-hover:bg-[#0a192f]/10 transition-colors duration-500" />
        
        {/* Badge Catégorie - Retour au design pur */}
        <div className="absolute top-4 left-4 bg-white px-3 py-1 shadow-sm">
          <span className="text-[9px] font-black uppercase tracking-widest text-[#0a192f]">
            {post.category}
          </span>
        </div>
      </div>

      {/* Zone Contenu */}
      <div className="p-8 flex flex-col flex-grow relative">
        {/* Ligne de propagation signature */}
        <div className="absolute top-0 left-8 w-0 h-[2px] bg-[#2589b0] transition-all duration-500 group-hover:w-16" />

        <div className="flex items-center gap-4 mb-4">
          <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-tighter">{post.date}</span>
          <div className="w-1.5 h-1.5 bg-zinc-200 rotate-45" />
          <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-tighter">{post.readTime}</span>
        </div>

        <h3 className="text-xl font-black text-[#0a192f] uppercase italic tracking-tighter leading-tight mb-4 group-hover:text-[#2589b0] transition-colors duration-300">
          {post.title}
        </h3>

        <p className="text-zinc-500 text-sm leading-relaxed mb-8 flex-grow">
          {post.excerpt}
        </p>

        <Link 
          href={`/blog/${post.id}`}
          className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-[#0a192f] group-hover:gap-4 transition-all duration-300"
        >
          Lire l'article <ArrowUpRightIcon className="w-4 h-4 stroke-[2.5]" />
        </Link>
      </div>
    </motion.div>
  );
};