// utils/whatsappService.ts

const WHATSAPP_NUMBER = "237677092043"; // Ton numéro principal Monya Industrie

export const sendWhatsAppMessage = (type: 'produit' | 'devis' | 'contact', data: any) => {
  let message = "";

  switch (type) {
    case 'produit':
      message = `Bonjour Monya Industrie, je suis intéressé par le produit suivant :
      
*Désignation :* ${data.name}
*Référence :* ${data.ref || 'N/A'}
*Lien :* ${window.location.href}

Pouvez-vous me donner plus d'informations sur la disponibilité ?`;
      break;

    case 'devis':
      message = `*DEMANDE DE DEVIS TECHNIQUE*
      
*Client :* ${data.clientName}
*Service :* ${data.serviceName}
*Besoin :* ${data.description}

Merci de me recontacter pour une étude approfondie.`;
      break;

    default:
      message = `Bonjour Monya Industrie, j'aimerais entrer en contact avec votre équipe technique.`;
  }

  const encodedMessage = encodeURIComponent(message);
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`, '_blank');
};