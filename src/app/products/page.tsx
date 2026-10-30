'use client';

import HeroGeneric from "@/components/layout/HeroGeneric";
import ProductCatalog from "@/components/products/ProductCatalog";
import FinalCTA from "@/components/about/FinalCTA";
import { motion } from 'framer-motion';

export default function ProductsPage() {
  return (
    <main className="bg-white min-h-screen">
      {/* 1. Hero Section : Impact visuel immédiat */}
      <HeroGeneric 
        title={
          <>
            Solutions Industrielles <br />
            <span className="text-[#2589b0]">& Équipements de Précision.</span>
          </>
        }
        description="De la fourniture de gaz médicaux à la protection incendie, nous équipons les leaders de l'industrie avec les standards les plus exigeants du marché."
        imagePath="https://res.cloudinary.com/dhfasi2fh/image/upload/v1777985765/hero_product_dtvkvd.jpg"
        badgeText="Notre Catalogue"
      />

      {/* 2. Section de Réassurance (Chiffres/Labels) */}
      <section className="py-12 border-y border-zinc-100 bg-zinc-50/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: "Produits Certifiés", value: "100%" },
              { label: "Partenaires Stratégiques", value: "20+" },
              { label: "Support Technique", value: "24/7" },
              { label: "Zones Couvertes", value: "CEMAC" }
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <p className="text-2xl font-black text-[#0a192f]">{stat.value}</p>
                <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mt-1">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Le Catalogue Filtrable (Composant Premium Full-Width) */}
      <div id="catalog">
        <ProductCatalog />
      </div>

      {/* 4. CTA Final : Conversion */}
      {/* Le bloc Expertise a été retiré pour alléger la navigation vers le CTA */}
      <FinalCTA />
    </main>
  );
}