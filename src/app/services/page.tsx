import { SERVICES } from '@/datas/services';
import { ServiceCard } from '@/components/services/ServiceCard';
import Link from 'next/link';

export default function ServicesPage() {
  return (
    <main className="bg-white pt-32">
      
      {/* 1. SECTION HERO */}
      <section className="max-w-7xl mx-auto px-6 mb-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-3xl">
            <span className="text-[#2589b0] text-[10px] font-black uppercase tracking-[0.4em] mb-4 block">
              Expertise Technique
            </span>
            <h1 className="text-5xl md:text-8xl font-black text-[#0a192f] tracking-tighter uppercase italic leading-[0.8] mb-8">
              Services de <span className="text-[#2589b0]">Pointe</span>
            </h1>
            <p className="text-zinc-500 text-lg md:text-xl leading-relaxed border-l-4 border-zinc-100 pl-8">
              Notre personnel hautement qualifié assure la maintenance critique et l'installation 
              de systèmes haute performance pour l'industrie et la santé dans toute la zone CEMAC.
            </p>
          </div>
          <div className="hidden lg:block text-right">
            <div className="text-7xl font-black text-zinc-50 leading-none select-none">EXPERTISE</div>
          </div>
        </div>
      </section>

      {/* 2. GRILLE DE SERVICES */}
      <section className="max-w-7xl mx-auto px-6 mb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {SERVICES.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </section>

      {/* 3. SECTION MÉTHODOLOGIE (L'ajout "Utile") */}
      <section className="bg-[#f8f9fa] py-32 border-y border-zinc-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-20">
            <span className="text-[#2589b0] text-[10px] font-black uppercase tracking-[0.4em] mb-4 block">
              Workflow Opérationnel
            </span>
            <h2 className="text-4xl md:text-6xl font-black text-[#0a192f] tracking-tighter uppercase italic leading-[0.8]">
              Notre <span className="text-[#2589b0]">Méthodologie</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {[
              {
                step: "01",
                title: "Audit & Diagnostic",
                desc: "Analyse critique de vos installations et identification des points de non-conformité aux normes internationales."
              },
              {
                step: "02",
                title: "Intervention Technique",
                desc: "Déploiement de nos ingénieurs pour la maintenance, l'installation ou la réparation avec un équipement de pointe."
              },
              {
                step: "03",
                title: "Certification & Suivi",
                desc: "Remise des rapports techniques, mise en conformité ISO et planification des maintenances préventives."
              }
            ].map((item, i) => (
              <div key={i} className="relative group">
                <div className="text-8xl font-black text-zinc-200/40 group-hover:text-[#2589b0]/20 transition-all duration-500 italic mb-4 select-none">
                  {item.step}
                </div>
                <div className="w-12 h-[3px] bg-[#2589b0] mb-6" />
                <h3 className="text-xl font-black text-[#0a192f] uppercase italic mb-4">
                  {item.title}
                </h3>
                <p className="text-zinc-500 text-sm leading-relaxed max-w-xs">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SECTION CTA */}
      <section className="max-w-7xl mx-auto px-6 py-32">
        <div className="relative bg-[#0a192f] p-12 md:p-24 overflow-hidden border border-zinc-800">
          <div 
            className="absolute inset-0 opacity-[0.07] pointer-events-none" 
            style={{ 
              backgroundImage: 'linear-gradient(#2589b0 1px, transparent 1px), linear-gradient(90deg, #2589b0 1px, transparent 1px)', 
              backgroundSize: '40px 40px' 
            }} 
          />
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#2589b0] translate-x-16 -translate-y-16 rotate-45 z-0" />
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="text-left max-w-2xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-[2px] bg-[#2589b0]" />
                <span className="text-[#2589b0] text-[10px] font-black uppercase tracking-[0.4em]">
                  Support 24/7 / CEMAC ZONE
                </span>
              </div>
              <h2 className="text-4xl md:text-6xl font-black text-white uppercase italic tracking-tighter leading-[0.85]">
                Besoin d'une <span className="text-transparent" style={{ WebkitTextStroke: '1px white' }}>intervention</span> <br/> 
                technique immédiate ?
              </h2>
            </div>
            <div className="relative group self-start md:self-center">
                {/* La bordure décorative qui bouge au survol */}
                <div className="absolute inset-0 border-2 border-[#2683c6] translate-x-2 translate-y-2 transition-transform duration-300 group-hover:translate-x-0 group-hover:translate-y-0" />
                
                <Link 
                    href="/contact" 
                    className="relative block bg-white text-[#0a192f] px-12 py-6 text-[11px] font-black uppercase tracking-[0.2em] hover:bg-[#2683c6] hover:text-white transition-colors duration-500 text-center"
                >
                    Contactez nos experts
                </Link>
                </div>
          </div>
        </div>
      </section>
    </main>
  );
}