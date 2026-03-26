export interface ServiceType {
  id: string;
  title: string;
  description: string;
  iconId: 'incendie' | 'medical' | 'soudage' | 'formation'; // Union type pour plus de sécurité
  features: string[];
  color: string;
}

export const SERVICES: ServiceType[] = [
  {
    id: 'incendie',
    title: 'Protection Incendie',
    description: "Installation et maintenance de systèmes de lutte contre l'incendie en milieux critiques et atmosphères explosives (ATEX).",
    iconId: 'incendie',
    features: [
      "Pose de canalisation du réseau incendie",
      "Vérification, recharge et réépreuve d'extincteurs",
      "Maintenance de systèmes de détection",
      "Expertise et audit de conformité"
    ],
    color: "#e11d48"
  },
  {
    id: 'medical',
    title: 'Fluides Médicaux',
    description: "Ingénierie spécialisée dans la distribution des fluides médicaux pour les infrastructures hospitalières.",
    iconId: 'medical',
    features: [
      "Installation de réseaux de fluides médicaux",
      "Maintenance préventive des systèmes",
      "Ingénierie d'assistance technique",
      "SAV et suivi de performance"
    ],
    color: "#2589b0"
  },
  {
    id: 'soudage',
    title: 'Soudage & Gaz',
    description: "Solutions de maintenance pour équipements de soudure haute précision et réseaux de gaz industriels.",
    iconId: 'soudage',
    features: [
      "Maintenance des postes à souder",
      "Installation de réseaux de gaz",
      "Maintenance de machines automatiques",
      "Assistance technique sur site"
    ],
    color: "#f59e0b"
  },
  {
    id: 'formation',
    title: 'Centre de Formation',
    description: "Transmission du savoir-faire expert à travers des modules théoriques et pratiques certifiés.",
    iconId: 'formation',
    features: [
      "Formation Protection Incendie",
      "Soudage et maintenance technique",
      "Management & Gestion de Projet",
      "Qualité et HSE"
    ],
    color: "#0a192f"
  }
];