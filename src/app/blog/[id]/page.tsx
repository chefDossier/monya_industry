'use client';

import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { BLOG_POSTS } from '@/datas/blog';
import { ArrowLeftIcon, ClockIcon, TagIcon } from '@heroicons/react/24/outline';

export default function PostDetailPage() {
  const params = useParams();
  const router = useRouter();
  
  // Recherche de l'article par ID
  const post = BLOG_POSTS.find((p) => p.id === params.id);

  // Si l'article n'existe pas
  if (!post) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-white px-6">
        <h1 className="text-4xl font-black text-[#0a192f] uppercase italic mb-4">Article introuvable</h1>
        <button 
          onClick={() => router.push('/blog')}
          className="text-[10px] font-black uppercase tracking-widest text-[#2589b0] hover:underline"
        >
          Retour au centre de ressources
        </button>
      </div>
    );
  }

  return (
    <main className="bg-white min-h-screen pt-32 pb-20 overflow-x-hidden">
      
      {/* 1. FIL D'ARIANE / RETOUR */}
      <nav className="max-w-4xl mx-auto px-6 mb-12">
        <Link 
          href="/blog" 
          className="group flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 hover:text-[#0a192f] transition-colors"
        >
          <ArrowLeftIcon className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          Retour aux articles
        </Link>
      </nav>

      {/* 2. HERO SECTION - Titre & Meta */}
      <header className="max-w-4xl mx-auto px-6 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-6">
            <span className="bg-[#0a192f] text-white text-[9px] font-black uppercase tracking-widest px-3 py-1">
              {post.category}
            </span>
            <div className="flex items-center gap-2 text-zinc-400 text-[10px] font-bold uppercase">
              <ClockIcon className="w-3.5 h-3.5" />
              {post.readTime} de lecture
            </div>
          </div>

          <h1 className="text-4xl md:text-6xl font-black text-[#0a192f] uppercase italic leading-[0.9] tracking-tighter mb-8">
            {post.title}
          </h1>

          <p className="text-xl text-zinc-500 leading-relaxed italic border-l-4 border-[#2589b0] pl-6 py-2">
            {post.excerpt}
          </p>
        </motion.div>
      </header>

      {/* 3. IMAGE PRINCIPALE */}
      <section className="max-w-7xl mx-auto px-6 mb-20">
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative aspect-[21/9] overflow-hidden bg-zinc-100 border border-zinc-100"
        >
          <Image 
            src={post.image} 
            alt={post.title} 
            fill 
            priority
            className="object-cover"
          />
        </motion.div>
      </section>

      {/* 4. CONTENU DE L'ARTICLE */}
      <article className="max-w-3xl mx-auto px-6">
        <div className="prose prose-zinc max-w-none">
          {/* Simulation de contenu détaillé */}
          <div className="space-y-8 text-zinc-600 leading-loose text-lg">
            <p>
              Dans le cadre des opérations industrielles modernes en zone CEMAC, la conformité aux normes internationales
              n'est plus une option mais un impératif de sécurité. Cet article explore les mécanismes techniques 
              derrière <strong>{post.title.toLowerCase()}</strong>.
            </p>

            <h2 className="text-2xl font-black text-[#0a192f] uppercase italic tracking-tight mt-12 mb-4">
              Analyse des protocoles techniques
            </h2>
            <p>
              Le déploiement de solutions robustes nécessite une compréhension approfondie des contraintes locales. 
              Qu'il s'agisse de fluides médicaux ou de structures métalliques complexes, les cycles de maintenance 
              doivent intégrer des variables de température et d'humidité spécifiques à notre région.
            </p>

            <blockquote className="border-l-4 border-[#2589b0] bg-zinc-50 p-8 italic text-[#0a192f] font-medium">
              "L'excellence technique ne réside pas dans la complexité de l'outil, mais dans la rigueur de son application quotidienne."
            </blockquote>

            <h2 className="text-2xl font-black text-[#0a192f] uppercase italic tracking-tight mt-12 mb-4">
              Recommandations opérationnelles
            </h2>
            <ul className="list-disc pl-6 space-y-4">
              <li>Audit semestriel des installations critiques.</li>
              <li>Mise à jour des certifications du personnel technique.</li>
              <li>Monitoring en temps réel via des capteurs IoT basse consommation.</li>
            </ul>
          </div>
        </div>

        {/* TAGS */}
        <div className="mt-20 pt-10 border-t border-zinc-100 flex flex-wrap gap-3">
          {post.tags.map((tag) => (
            <span key={tag} className="flex items-center gap-1.5 text-[10px] font-bold text-zinc-400 uppercase tracking-widest border border-zinc-200 px-4 py-2 hover:border-[#2589b0] hover:text-[#2589b0] transition-colors cursor-default">
              <TagIcon className="w-3 h-3" />
              {tag}
            </span>
          ))}
        </div>
      </article>

      {/* 5. CTA DE FIN - Engagement */}
      <section className="max-w-3xl mx-auto px-6 mt-32 text-center">
        <div className="bg-[#0a192f] p-12 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#2589b0] opacity-20 blur-3xl group-hover:opacity-40 transition-opacity" />
          <h3 className="text-2xl font-black text-white uppercase italic mb-6 relative z-10">
            Besoin d'une expertise sur ce sujet ?
          </h3>
          <p className="text-zinc-400 text-sm mb-8 relative z-10">
            Nos ingénieurs sont disponibles pour auditer vos installations et vous accompagner dans votre mise en conformité.
          </p>
          <Link 
            href="/contact"
            className="inline-block bg-[#2589b0] text-white px-10 py-4 text-[10px] font-black uppercase tracking-[0.3em] hover:bg-white hover:text-[#0a192f] transition-all relative z-10"
          >
            Consulter nos experts
          </Link>
        </div>
      </section>
    </main>
  );
}