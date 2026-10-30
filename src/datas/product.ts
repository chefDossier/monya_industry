// Base Cloudinary pour les images
const CLOUDINARY_BASE_URL = "https://res.cloudinary.com/dhfasi2fh/image/upload/v1777907061/";

export const CATEGORIES = [
  { id: 'all', label: 'Tous les produits' },
  { id: 'soudage', label: 'Soudage & Coupage' },
  { id: 'medical', label: 'Équipement Médical' },
  { id: 'incendie', label: 'Protection Incendie' },
  { id: 'gaz', label: 'Gaz Industriels & Médicaux' },
  { id: 'froid', label: 'Froid & Climatisation' },
  { id: 'accessoires', label: 'Accessoires & EPI' },
  { id: 'services', label: 'Ingénierie & Formation' },
];

export const PRODUCTS = [
  // --- PROTECTION INCENDIE (ID 1-8) ---
  {
    id: 1,
    category: 'incendie',
    categoryLabel: 'Protection Incendie',
    name: 'Robinet Incendie Armé (RIA)',
    description: 'Équipement essentiel pour un accès rapide à l’eau. Conçu pour une utilisation efficace en urgence dans les bâtiments et industries.',
    image: `${CLOUDINARY_BASE_URL}e1_ruemmd.jpg`,
    features: ['Accès rapide à l’eau', 'Utilisation intuitive', 'Protection industrielle', 'Conformité normes']
  },
  {
    id: 2,
    category: 'incendie',
    categoryLabel: 'Protection Incendie',
    name: 'Gamme d’Extincteurs Portables',
    description: 'Dispositifs pour éteindre ou contrôler les incendies. Disponibles en Eau, Mousse, Poudre, Gaz et CO2.',
    image: `${CLOUDINARY_BASE_URL}e2_pbsyz6.jpg`,
    features: ['Classes A, B, C', 'Portables ou fixes', 'Usage polyvalent', 'Haute fiabilité']
  },
  {
    id: 3,
    category: 'incendie',
    categoryLabel: 'Protection Incendie',
    name: 'Système d’Extinction Automatique',
    description: 'Détection thermique et déclenchement automatique pour supprimer les incendies dès leur apparition.',
    image: `${CLOUDINARY_BASE_URL}e3_w68jab.jpg`,
    features: ['Détection chaleur', 'Suppression auto', 'Sécurité locaux', 'Réaction ultra-rapide']
  },

  {
    id: 4,
    category: 'incendie',
    categoryLabel: 'Protection Incendie',
    name: 'Centrale d’Alarme Adressable',
    description: 'Unité intelligente recevant et transmettant les signaux d’alerte avec adressage précis des équipements.',
    image: `${CLOUDINARY_BASE_URL}e4_lfkqq4.jpg`,
    features: ['Affichage signaux', 'Liaison équipements', 'Adressage précis', 'Contrôle système']
  },

  {
    id: 5,
    category: 'incendie',
    categoryLabel: 'Protection Incendie',
    name: 'Centrale Incendie Conventionnelle',
    description: 'Solution de surveillance par zones utilisant des détecteurs et déclencheurs manuels.',
    image: `${CLOUDINARY_BASE_URL}e6_e02qsd.png`,
    features: ['Surveillance par zones', 'Circuit dédié', 'Fiabilité éprouvée', 'Installation simplifiée']
  },
  {
    id: 6,
    category: 'incendie',
    categoryLabel: 'Protection Incendie',
    name: 'Détecteur Optique de Fumée',
    description: 'Détecteur photoélectrique adressable avec microprocesseur interne pour une détection précoce.',
    image: `${CLOUDINARY_BASE_URL}e8_kgpvgy.jpg`,
    features: ['Photoélectrique', 'Adressable', 'Bus à deux fils', 'Haute précision']
  },
  {
    id: 7,
    category: 'incendie',
    categoryLabel: 'Protection Incendie',
    name: 'Déclencheur Manuel Adressable',
    description: 'Bouton d’alerte manuelle pour confirmation d’incendie, compatible avec les systèmes intelligents.',
    image: `${CLOUDINARY_BASE_URL}e11_vlftfj.jpg`,
    features: ['Indicateur LED rouge', 'Codage électronique', 'Simple pression', 'Usage intérieur']
  },
  {
    id: 8,
    category: 'incendie',
    categoryLabel: 'Protection Incendie',
    name: 'Module GSM d’Alerte',
    description: 'Transmet les alertes incendie ou défauts directement par SMS sur téléphone portable.',
    image: `${CLOUDINARY_BASE_URL}e13_wryyqy.jpg`,
    features: ['Alerte SMS distante', '3 signaux externes', 'Compatible systèmes auto', 'Sécurité accrue']
  },

  // --- GAZ INDUSTRIELS & MÉDICAUX (ID 9-14) ---
  {
    id: 9,
    category: 'gaz',
    categoryLabel: 'Gaz Industriels & Médicaux',
    name: 'Argon Pur',
    description: 'Gaz inerte de protection pour soudures MIG/TIG et fabrication de semi-conducteurs.',
    image: `${CLOUDINARY_BASE_URL}argon_g2lgrc.jpg`,
    features: ['Gaz inerte', 'Protection soudage', 'Qualité analytique', 'Haute pureté']
  },
  {
    id: 10,
    category: 'gaz',
    categoryLabel: 'Gaz Industriels & Médicaux',
    name: 'Gaz Inerte IG 55',
    description: 'Mélange Azote (52%) et Argon (40%) pour extinction incendie. Non conducteur et non corrosif.',
    image: `${CLOUDINARY_BASE_URL}e16_uo8m1p.png`,
    features: ['Mélange propre', 'Protection serveurs', 'Non toxique', 'Pétrochimie']
  },
  {
    id: 11,
    category: 'gaz',
    categoryLabel: 'Gaz Industriels & Médicaux',
    name: 'Oxygène (O2)',
    description: 'Comburant essentiel pour l’oxygénothérapie médicale et le coupage industriel.',
    image: `${CLOUDINARY_BASE_URL}e17_khrmuw.png`,
    features: ['Comburant puissant', 'Médical/Industriel', 'Soutien combustion', 'Bouteilles haute pression']
  },
  {
    id: 12,
    category: 'gaz',
    categoryLabel: 'Gaz Industriels & Médicaux',
    name: 'Acétylène',
    description: 'Gaz utilisé pour la soudure et découpe au chalumeau oxyacétylénique.',
    image: `${CLOUDINARY_BASE_URL}e19_gr6t91.png`,
    features: ['Haute température', 'Soudure flamme', 'Construction mécanique', 'Gaz réactif']
  },
  {
    id: 13,
    category: 'gaz',
    categoryLabel: 'Gaz Industriels & Médicaux',
    name: 'Azote (N2)',
    description: 'Gaz inerte utilisé pour protéger les équipements de l’oxydation de l’air ambiant.',
    image: `${CLOUDINARY_BASE_URL}e22_cx0fya.png`,
    features: ['Inertage', 'Protection équipements', 'Usage industriel', 'Purge de réseaux']
  },
  {
    id: 14,
    category: 'gaz',
    categoryLabel: 'Gaz Industriels & Médicaux',
    name: 'Dioxyde de Carbone (CO2)',
    description: 'Gaz incolore et inerte utilisé pour le soudage, le refroidissement et l’agroalimentaire.',
    image: `${CLOUDINARY_BASE_URL}e23_lcobuh.png`,
    features: ['Multi-usage', 'Soudage MAG', 'Refroidissement', 'Non toxique']
  },

  // --- ÉQUIPEMENT MÉDICAL (ID 15-24) ---
  {
    id: 15,
    category: 'medical',
    categoryLabel: 'Équipement Médical',
    name: 'Prise Murale Oxygène',
    description: 'Conception monobloc pour branchement rapide sans risque d’interversion des fluides.',
    image: `${CLOUDINARY_BASE_URL}e24_ccvosg.jpg`,
    features: ['Anti-erreur', 'Branchement rapide', 'Norme médicale', 'Design breveté']
  },
  {
    id: 16,
    category: 'medical',
    categoryLabel: 'Équipement Médical',
    name: 'Prise Vide (VACUUM)',
    description: 'Dispositif pour le désencombrement des voies respiratoires et le drainage chirurgical.',
    image: `${CLOUDINARY_BASE_URL}e24_xomuow.png`,
    features: ['Drainage sécurisé', 'Raccordement rapide', 'Usage hospitalier', 'Aspiration']
  },
  {
    id: 17,
    category: 'medical',
    categoryLabel: 'Équipement Médical',
    name: 'Masque Oxygène (Adulte/Pédiatrique)',
    description: 'Dispositif médical étanche avec valves anti-retour pour l’administration d’oxygène.',
    image: `${CLOUDINARY_BASE_URL}e28_wiozbt.png`,
    features: ['Bandes élastiques', 'Sans DEHP', 'Haute concentration', 'Confortable']
  },
  {
    id: 18,
    category: 'medical',
    categoryLabel: 'Équipement Médical',
    name: 'Débitmètre pour Prise Murale',
    description: 'Règle précisément le débit d’oxygène ou d’air administré (0 à 15 L/min).',
    image: `${CLOUDINARY_BASE_URL}e30_zvhlka.png`,
    features: ['0-15 L/min', 'Embout verrouillable', 'Source murale', 'Réglage fin']
  },
  {
    id: 19,
    category: 'medical',
    categoryLabel: 'Équipement Médical',
    name: 'Détendeur-Débitmètre Bouteille O2',
    description: 'Régulateur pour bouteille mobile, supportant jusqu’à 300 bar.',
    image: `${CLOUDINARY_BASE_URL}e31_fcuixr.jpg`,
    features: ['Jusqu’à 300 bar', 'Sortie stable', 'Usage mobile', 'O2 médical']
  },
  {
    id: 20,
    category: 'medical',
    categoryLabel: 'Équipement Médical',
    name: 'Plateau Réniforme Inox',
    description: 'Outil médical en acier inoxydable pour collecter les fluides et déchets.',
    image: `${CLOUDINARY_BASE_URL}e26_zanl1w.png`,
    features: ['Inox lisse', 'Autoclavable', 'Forme ergonomique', 'Hygiène garantie']
  },
  {
    id: 21,
    category: 'medical',
    categoryLabel: 'Équipement Médical',
    name: 'Manomètre 0-16 Bars',
    description: 'Indicateur de pression haute précision résistant aux chocs et vibrations.',
    image: `${CLOUDINARY_BASE_URL}e32_j1j0vu.jpg`,
    features: ['Haute stabilité', 'Fluides agressifs', 'Acier robuste', 'Lecture claire']
  },
  {
    id: 22,
    category: 'medical',
    categoryLabel: 'Équipement Médical',
    name: 'Capteur de Pression',
    description: 'Convertit la pression fluide/gaz en signal électrique pour surveillance continue.',
    image: `${CLOUDINARY_BASE_URL}e33_rkmq07.png`,
    features: ['Signal électrique', 'Contrôle process', 'Précision digitale', 'Fiabilité']
  },
  {
    id: 23,
    category: 'medical',
    categoryLabel: 'Équipement Médical',
    name: 'Raccords Cuivre (Té/Coude/Manchon)',
    description: 'Composants de plomberie médicale pour réseaux de gaz hospitaliers.',
    image: `${CLOUDINARY_BASE_URL}raccord_stn2ex.png`,
    features: ['Cuivre pur', 'Soudure étanche', 'Diamètre 12ml', 'Conformité fluide']
  },

  // --- SOUDAGE & COUPAGE (ID 24-34) ---
  {
    id: 24,
    category: 'soudage',
    categoryLabel: 'Soudage & Coupage',
    name: 'Électrodes de Soudure GEKA',
    description: 'Électrodes professionnelles haute performance pour toutes applications industrielles.',
    image: `${CLOUDINARY_BASE_URL}e37_gza9gx.jpg`,
    features: ['Multi-diamètres', 'Usage industriel', 'Fiabilité d’arc', 'Marque Premium']
  },
  {
    id: 25,
    category: 'soudage',
    categoryLabel: 'Soudage & Coupage',
    name: 'Électrodes SUPERON E6010',
    description: 'Idéales pour métaux rouillés et soudures en position verticale.',
    image: `${CLOUDINARY_BASE_URL}e38_q2k5vt.jpg`,
    features: ['Forte pénétration', 'Arc stable', 'Soudage vertical', 'Haute qualité']
  },
  {
    id: 26,
    category: 'soudage',
    categoryLabel: 'Soudage & Coupage',
    name: 'Électrodes ESAB (OK 48 / 55)',
    description: 'Gamme d’électrodes de renommée mondiale pour soudage de précision.',
    image: `${CLOUDINARY_BASE_URL}e39_l19v1h.jpg`,
    features: ['OK 48.00 / 55.00', 'Qualité optimale', 'Usage critique', 'Laitier facile']
  },
  {
    id: 27,
    category: 'soudage',
    categoryLabel: 'Soudage & Coupage',
    name: 'Chalumeau VARIAL 400',
    description: 'Pour plomberie et chaudronnerie. Livré avec 7 buses (40 à 400 L/h).',
    image: `${CLOUDINARY_BASE_URL}e40_ftdkkz.jpg`,
    features: ['Sécurité manche', '7 buses incluses', 'SAF-FRO Quality', 'Brasage précis']
  },
  {
    id: 28,
    category: 'soudage',
    categoryLabel: 'Soudage & Coupage',
    name: 'Chalumeau Coupeur PYROCOPT G1',
    description: 'Conception robuste pour environnements difficiles. Capacité de coupe jusqu’à 300mm.',
    image: `${CLOUDINARY_BASE_URL}e41_yvg9rc.png`,
    features: ['Mélange tête', 'Coupe 300mm', 'Usage intensif', 'Standard G1']
  },
  {
    id: 29,
    category: 'soudage',
    categoryLabel: 'Soudage & Coupage',
    name: 'Manodétendeur BOSS WELL',
    description: 'Régulateur crucial pour pression constante de gaz (O2/Acétylène/CO2).',
    image: `${CLOUDINARY_BASE_URL}e42_pylywn.jpg`,
    features: ['Contrôle précis', 'Heavy Duty', 'Sécurité gaz', 'Manomètre intégré']
  },
  {
    id: 30,
    category: 'soudage',
    categoryLabel: 'Soudage & Coupage',
    name: 'Postes à Souder (Arc/MIG/TIG)',
    description: 'Équipements complets pour soudage manuel et automatique.',
    image: `${CLOUDINARY_BASE_URL}e48_h8a17v.jpg`,
    features: ['Inverter tech', 'Multi-procédés', 'Robuste', 'Compact']
  },
  {
    id: 31,
    category: 'soudage',
    categoryLabel: 'Soudage & Coupage',
    name: 'Têtes de Coupe WELDLINE',
    description: 'Précision optimale pour découpe plasma et oxycoupage.',
    image: `${CLOUDINARY_BASE_URL}e43_zstcmt.jpg`,
    features: ['Compatible multi-gaz', 'Longue durée', 'Coupe propre', 'Remplacement facile']
  },

  // --- FROID & CLIMATISATION (ID 32-35) ---
  {
    id: 32,
    category: 'froid',
    categoryLabel: 'Froid & Climatisation',
    name: 'Gaz Réfrigérant R407C / R410A',
    description: 'Fluides thermodynamiques haute performance pour systèmes de climatisation.',
    image: `${CLOUDINARY_BASE_URL}refrigerant-gas_uv9knv.jpg`,
    features: ['Impact minimal env.', 'Performance froid', 'Coût compétitif', 'Usage industriel']
  },
  {
    id: 33,
    category: 'froid',
    categoryLabel: 'Froid & Climatisation',
    name: 'Gaz Réfrigérant R22',
    description: 'Gaz classique pour maintenance d’installations frigorifiques existantes.',
    image: `${CLOUDINARY_BASE_URL}refirgerant_dwuqrq.webp`,
    features: ['Maintenance', 'Froid commercial', 'Propriétés stables', 'Recharge']
  },
  // hhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhh
  // hhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhh
  // hhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhh
  // hhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhh
  // --- ACCESSOIRES & EPI (ID 34-39) ---
  {
    id: 34,
    category: 'accessoires',
    categoryLabel: 'Accessoires & EPI',
    name: 'Disques à Couper VULCAN',
    description: 'Tronçonnage rapide pour aciers inoxydables et carbone.',
    image: `${CLOUDINARY_BASE_URL}e44_fl8vbl.jpg`,
    features: ['Coupe rapide', 'Durabilité', 'Inox/Carbone', 'Usage meuleuse']
  },
  {
    id: 35,
    category: 'accessoires',
    categoryLabel: 'Accessoires & EPI',
    name: 'Clapets Anti-Retour SECURISAF',
    description: 'Sécurité indispensable empêchant les retours de gaz et de flamme.',
    image: `${CLOUDINARY_BASE_URL}e49_h6uzrh.jpg`,
    features: ['Anti-retour flamme', 'Oxygène/Acétylène', 'Protection opérateur', 'Standard SAF']
  },
  {
    id: 36,
    category: 'accessoires',
    categoryLabel: 'Accessoires & EPI',
    name: 'Câbles de Soudure',
    description: 'Câbles haute conductivité pour postes à souder.',
    image: `${CLOUDINARY_BASE_URL}cable_j98d9o.jpg`,
    features: ['Souplesse', 'Isolation forte', 'Section variée', 'Connecteurs robustes']
  },

  // --- SERVICES & INGÉNIERIE (ID 40-42) ---
  
  {
    id: 37, // ID suivant votre dernière entrée
    category: 'incendie',
    categoryLabel: 'Protection Incendie',
    name: 'Sirène d’Alarme Sonore et Visuelle',
    description: 'Dispositif d’alerte bitension conçu pour émettre des signaux d’alarme critiques (son et lumière) après réception d’une commande de la centrale.',
    image: `${CLOUDINARY_BASE_URL}e12_nep2xs.png`,
    features: [
      'Alimentation DC24V',
      'Connexion boucle de bus',
      'Compatible centrale adressable',
      'Double alerte : Sonore & Visuelle',
      'Activation automatique sur accident'
    ]
  },
];