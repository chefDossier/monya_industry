    export interface Product {
    id: string | number;
    name: string;
    category: string;         // Identifiant technique (ex: 'moteurs', 'pompes')
    categoryLabel: string;    // Label affiché (ex: 'Énergie & Moteurs')
    description: string;
    image: string;            // Chemin de l'image (URL ou local)
    
    // Liste des points techniques affichés dans la modal et les cartes
    features: string[];       
    
    // Optionnel : spécifications plus détaillées si tu souhaites 
    // séparer les caractéristiques simples des données brutes
    specs?: {
        label: string;
        value: string;
    }[];

    // Optionnel : statut du produit
    status?: 'available' | 'on-demand' | 'discontinued';
    
    // Optionnel : lien vers le PDF si différent de la génération dynamique
    pdfUrl?: string;
    }

    // Optionnel : Type pour tes catégories de filtres
    export interface Category {
    id: string;
    label: string;
    }