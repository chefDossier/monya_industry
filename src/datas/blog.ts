import { BlogPost } from '@/types/blog';

export const BLOG_POSTS: BlogPost[] = [
  // --- MÉDICAL ---
  {
    id: '1',
    title: "Maintenance des réseaux de fluides médicaux : Les points critiques",
    excerpt: "Analyse des protocoles de maintenance préventive pour garantir la continuité de l'oxygène médicinal en milieu hospitalier.",
    category: "Médical",
    date: "22 Mars 2026",
    readTime: "5 min",
    image: "/blog/medical-fluids.jpg",
    tags: ["Maintenance", "Hôpital", "Normes ISO"]
  },
  {
    id: '4',
    title: "Installation de centrales de vide : Sécurité et performance",
    excerpt: "Comment dimensionner les centrales de vide pour les blocs opératoires en respectant la norme NF EN ISO 7396-1.",
    category: "Médical",
    date: "28 Février 2026",
    readTime: "6 min",
    image: "/blog/medical-vacuum.jpg",
    tags: ["Vide Médical", "Bloc Opératoire", "Ingénierie"]
  },

  // --- SÉCURITÉ ---
  {
    id: '2',
    title: "Protection incendie en milieu industriel : Guide de conformité",
    excerpt: "Comprendre les spécificités de la protection contre l'incendie dans les environnements à haut risque explosif (ATEX).",
    category: "Sécurité",
    date: "15 Mars 2026",
    readTime: "7 min",
    image: "/blog/fire-safety.jpg",
    tags: ["Incendie", "Sécurité", "ATEX"]
  },
  {
    id: '5',
    title: "Audit de vulnérabilité : Sécuriser les sites SEVESO",
    excerpt: "Méthodologie d'évaluation des risques pour les installations stockant des matières dangereuses en zone portuaire.",
    category: "Sécurité",
    date: "10 Février 2026",
    readTime: "8 min",
    image: "/blog/security-audit.jpg",
    tags: ["Audit", "Risques Industriels", "SEVESO"]
  },

  // --- SOUDAGE ---
  {
    id: '3',
    title: "Soudage haute précision dans l'industrie pétrolière",
    excerpt: "L'impact des technologies de soudage orbital sur l'intégrité structurelle des pipelines offshore.",
    category: "Soudage",
    date: "05 Mars 2026",
    readTime: "4 min",
    image: "/blog/welding-tech.jpg",
    tags: ["Soudage", "Gaz", "Pétrole"]
  },
  {
    id: '6',
    title: "Contrôle non destructif (CND) des soudures",
    excerpt: "Utilisation de la radiographie industrielle et des ultrasons pour valider la conformité des assemblages critiques.",
    category: "Soudage",
    date: "20 Janvier 2026",
    readTime: "6 min",
    image: "/blog/welding-control.jpg",
    tags: ["CND", "Qualité", "Métallurgie"]
  },

  // --- FORMATIONS ---
  {
    id: '7',
    title: "Certification habilitation électrique : Nouveaux enjeux",
    excerpt: "Pourquoi former vos techniciens aux niveaux H0-B0 et B1-B2 est devenu une obligation réglementaire stricte.",
    category: "Formations",
    date: "02 Mars 2026",
    readTime: "5 min",
    image: "/blog/training-electric.jpg",
    tags: ["Habilitation", "Électricité", "Sécurité"]
  },
  {
    id: '8',
    title: "Maîtriser les normes NFPA : Formation avancée",
    excerpt: "Retour sur notre dernier séminaire dédié aux standards internationaux de lutte contre l'incendie.",
    category: "Formations",
    date: "12 Janvier 2026",
    readTime: "10 min",
    image: "/blog/training-nfpa.jpg",
    tags: ["NFPA", "Expertise", "Standard"]
  },
  
  // --- MIXTE / NOUVEAU ---
  {
    id: '9',
    title: "Digitalisation de la maintenance industrielle",
    excerpt: "Comment l'IoT et la GMAO transforment la gestion des actifs dans les usines de production d'énergie.",
    category: "Sécurité",
    date: "05 Janvier 2026",
    readTime: "6 min",
    image: "/blog/industry-4.jpg",
    tags: ["IoT", "GMAO", "Digitalisation"]
  }
];