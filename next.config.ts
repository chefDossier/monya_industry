import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // 1. Autorise le domaine Cloudinary (Indispensable)
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        pathname: '/**', // Autorise tous les chemins sous ce domaine
      },
    ],
    
    // 2. Ta configuration de tailles (Optionnelle, Next.js a des valeurs par défaut)
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    
    // Note : Pour la qualité, on utilise généralement la prop quality={80} 
    // directement sur le composant <Image /> plutôt que dans le config.
  },
};

export default nextConfig;