export const CATEGORIES = [
  { id: 'all', label: 'Tous les produits' },
  { id: 'soudage', label: 'Soudage & Coupage' },
  { id: 'medical', label: 'Équipement Médical' },
  { id: 'incendie', label: 'Protection Incendie' },
  { id: 'gaz', label: 'Gaz Industriels & Médicaux' },
  { id: 'accessoires', label: 'Accessoires & EPI' },
];

export const PRODUCTS = [
  // --- SECTEUR SOUDAGE (PROCÉDÉS & MACHINES) ---
  {
    id: 1,
    category: 'soudage',
    categoryLabel: 'Soudage & Coupage',
    name: 'Générateur Arc Submergé (SAW)',
    description: 'Système automatique pour soudage à haut dépôt. Idéal pour les constructions navales et les réservoirs de grande capacité.',
    image: '/products/submerged-arc.jpg',
    features: ['Courant continu/alternatif', 'Chariot automoteur', 'Haute productivité', 'Fil-flux combiné', 'Contrôle dévidoir', 'ISO-SAW']
  },
  {
    id: 2,
    category: 'soudage',
    categoryLabel: 'Soudage & Coupage',
    name: 'Poste TIG Haute Fréquence Inverter',
    description: 'Expertise pour le soudage de précision sur alliages légers et aluminium. Contrôle du cycle de soudage complet (Pre-gaz / Post-gaz).',
    image: '/products/tig-hf.jpg',
    features: ['Amorçage sans contact', 'Pulsé ajustable', 'Compact & Portable', 'Refroidissement liquide', 'AC/DC TIG', '200A max']
  },
  {
    id: 3,
    category: 'soudage',
    categoryLabel: 'Soudage & Coupage',
    name: 'Banc d\'Oxycoupage Automatique',
    description: 'Machine de découpe motorisée sur rail pour une précision géométrique parfaite des aciers au carbone.',
    image: '/products/oxy-cutting-machine.jpg',
    features: ['Vitesse réglable', 'Découpe circulaire/droite', 'Multi-chalumeaux', 'Rail 3m inclus', 'Norme ISO', 'Propane/Acétylène']
  },

  // --- SECTEUR MÉDICAL (INFRASTRUCTURE & RÉANIMATION) ---
  {
    id: 4,
    category: 'medical',
    categoryLabel: 'Équipement Médical',
    name: 'Station d’Anesthésie de Bloc',
    description: 'Plateforme intégrée pour la ventilation assistée et le monitoring des gaz anesthésiques en bloc opératoire.',
    image: '/products/anesthesia-station.jpg',
    features: ['Ventilateur électronique', 'Mixeur O2/N2O/Air', 'Écran tactile 15"', 'Monitoring multiparamètres', 'Vaporisateurs inclus', 'CEMAC Certifiée']
  },
  {
    id: 5,
    category: 'medical',
    categoryLabel: 'Équipement Médical',
    name: 'Centrale de Vide Médical',
    description: 'Unité de production de vide pour aspiration chirurgicale. Système de régulation intelligent pour économie d’énergie.',
    image: '/products/medical-vacuum.jpg',
    features: ['Pompes lubrifiées/sèches', 'Cuve galvanisée 500L', 'Filtration bactériologique', 'Alarme MONITORING', 'Certifié ISO 7396', 'Inversion auto']
  },
  {
    id: 6,
    category: 'medical',
    categoryLabel: 'Équipement Médical',
    name: 'Régulateur de Vide Mural',
    description: 'Dispositif de réglage précis de la dépression pour aspiration des fluides en chambre patient.',
    image: '/products/vacuum-regulator.jpg',
    features: ['Manomètre 0-1000 mbar', 'Valve de sécurité', 'Bocal de protection', 'Raccord rapide O2', 'Hygiène hospitalière', 'Corps laiton']
  },
  {
    id: 7,
    category: 'medical',
    categoryLabel: 'Équipement Médical',
    name: 'Table d\'Opération Électro-hydraulique',
    description: 'Conçue pour toutes les disciplines chirurgicales. Permet des inclinaisons extrêmes pour un accès optimal.',
    image: '/products/op-table.jpg',
    features: ['Charge max 300kg', 'Mémoire de positions', 'Base en inox', 'Rails standard', 'Trendelenburg', 'Contrôle filaire']
  },

  // --- SECTEUR INCENDIE (DÉTECTION & EXTINCTION) ---
  {
    id: 8,
    category: 'incendie',
    categoryLabel: 'Protection Incendie',
    name: 'Système d’Extinction Automatique FM200',
    description: 'Protection pour salles serveurs et locaux électriques. Extinction par étouffement chimique sans dégâts collatéraux.',
    image: '/products/fm200-system.jpg',
    features: ['Détection précoce', 'Gaz propre non conducteur', 'Zéro résidu', 'Certifié EN 54', 'Buses 360°', 'CEMAC Certified']
  },
  {
    id: 9,
    category: 'incendie',
    categoryLabel: 'Protection Incendie',
    name: 'Motopompe Incendie Diesel Mobile',
    description: 'Groupe motopompe diesel pour alimentation des réseaux incendie en cas de défaillance électrique.',
    image: '/products/fire-pump.jpg',
    features: ['Démarrage rapide', 'Châssis remorquable', 'Débit 60m3/h', 'IP65', 'Norme ISO', '4 Cylindres']
  },
  {
    id: 10,
    category: 'incendie',
    categoryLabel: 'Protection Incendie',
    name: 'Détecteur de Flamme UV/IR Pro',
    description: 'Détection optique ultra-rapide pour zones à haut risque (stockage carburant, industrie chimique).',
    image: '/products/flame-detector.jpg',
    features: ['Portée 30m+', 'Immunité aux fausses alarmes', 'Antidéflagrant ATEX', 'Zone 1/21', 'Analyse spectrale', 'Silencieux']
  },

  // --- ACCESSOIRES & EPI (DÉTAILS TECHNIQUES) ---
  {
    id: 11,
    category: 'accessoires',
    categoryLabel: 'Accessoires & EPI',
    name: 'Torche MIG Refroidissement Liquide',
    description: 'Torche robuste pour soudage intensif à fort ampérage. Réduit la fatigue et l\'usure des pièces de rechange.',
    image: '/products/mig-torch.jpg',
    features: ['Connecteur européen', 'Poignée ergonomique', '500A max', '5 mètres de câble', 'Anti-écrasement', 'Usage industriel']
  },
  {
    id: 12,
    category: 'accessoires',
    categoryLabel: 'Accessoires & EPI',
    name: 'Anti-Retour Pare-Flamme (ARPF)',
    description: 'Dispositif de sécurité indispensable pour les équipements gaz. Empêche le retour de flamme vers les bouteilles.',
    image: '/products/flashback-arrestor.jpg',
    features: ['Filtre fritté', 'Clapet anti-retour', 'Norme ISO 5175', 'Double sécurité', 'Pression O2/Acet', 'CEMAC Certified']
  },
  {
    id: 13,
    category: 'accessoires',
    categoryLabel: 'Accessoires & EPI',
    name: 'Pince de Masse en Laiton Massif',
    description: 'Pince haute conductivité pour circuit de soudure. Ressort haute pression pour un contact optimal.',
    image: '/products/earth-clamp.jpg',
    features: ['600A capacité', 'Laiton massif', 'Connexion câble 70mm2', 'Mâchoires dentelées', 'Ressort puissant', 'Usage intensif']
  },
  {
    id: 14,
    category: 'accessoires',
    categoryLabel: 'Accessoires & EPI',
    name: 'Câble de Soudure Cuivre Extra-Souple',
    description: 'Câble de puissance avec gaine en caoutchouc haute résistance aux huiles et à la chaleur.',
    image: '/products/welding-cable.jpg',
    features: ['Section 35/50/70 mm2', 'Gaine néoprène H01N2-D', 'Souplesse extrême', 'Résistance aux abrasions', 'Code couleur', 'Usage industriel']
  },
  {
    id: 15,
    category: 'accessoires',
    categoryLabel: 'Accessoires & EPI',
    name: 'Visière de Protection Translucide Antibuée',
    description: 'EPI contre les projections de particules et de liquides chimiques. Ajustable et antibuée.',
    image: '/products/face-shield.jpg',
    features: ['Polycarbonate haute résistance', 'Serre-tête réglable', 'Légèreté (250g)', 'Vision 180°', 'Code couleur', 'Antiprojections']
  },
  {
    id: 16,
    category: 'incendie',
    categoryLabel: 'Protection Incendie',
    name: 'Lance à Débit Réglable Pro',
    description: 'Équipement pour pompiers et services de sécurité. Permet de choisir le jet (diffusé ou plein).',
    image: '/products/lance-pompier.jpg',
    features: ['Aluminium anodisé', 'Poignée pistolet', 'Bague rotative', 'Débit 200/400 L/min', 'Usage industriel', 'IP65']
  },
  {
    id: 17,
    category: 'medical',
    categoryLabel: 'Équipement Médical',
    name: 'Humidificateur de Gaz Médical',
    description: 'Accessoire pour oxygénothérapie évitant l’assèchement des muqueuses du patient.',
    image: '/products/humidifier.jpg',
    features: ['Bocal autoclavable', 'Connexion standard', 'Diffuseur silencieux', 'Corps aluminium', 'Raccord rapide O2', 'Conforme ISO']
  },
  {
    id: 18,
    category: 'incendie',
    categoryLabel: 'Protection Incendie',
    name: 'Sirène d’Alarme Incendie avec Flash',
    description: 'Indicateur sonore et visuel pour évacuation rapide des locaux industriels bruyants.',
    image: '/products/fire-siren.jpg',
    features: ['100 dB à 1m', 'Flash LED haute intensité', 'IP65', 'Adressable', 'Sorties sirènes', 'Historique d\'événements']
  },
  {
    id: 19,
    category: 'accessoires',
    categoryLabel: 'Accessoires & EPI',
    name: 'Électrodes de Tungstène (Lanthané)',
    description: 'Électrodes pour soudage TIG non-radioactives. Excellente tenue à l’arc sur aciers et inox.',
    image: '/products/tungsten.jpg',
    features: ['Extrémité bleue', 'Longue durée de vie', 'Amorçage facile', 'Usage industriel', 'Soudage aluminium', 'AC/DC TIG']
  },
  {
    id: 20,
    category: 'incendie',
    categoryLabel: 'Protection Incendie',
    name: 'Lance à Mousse Basse Foisonnement',
    description: 'Équipement pour feux de liquides inflammables (hydrocarbures). Projection de tapis de mousse.',
    image: '/products/foam-nozzle.jpg',
    features: ['Vanne quart de tour', 'Inox/Alu', 'Débit 200/400 L/min', 'Poignée pistolet', 'Bague rotative', 'Conforme EN']
  }
];