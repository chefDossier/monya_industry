import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Cela autorise Next.js à générer des images avec ces niveaux de qualité
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    // Ajoute ceci pour corriger l'erreur
    qualities: [70, 75, 80, 100], 
  },
};

export default nextConfig;
