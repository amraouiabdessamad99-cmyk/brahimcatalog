export type Language = 'FR' | 'AR' | 'ES' | 'EN';

export interface TranslationDict {
  navHome: string;
  navServices: string;
  navRegions: string;
  navProperties: string;
  navAbout: string;
  navContact: string;
  
  heroTitle: string;
  heroSubtitle: string;
  heroBadge: string;
  heroContactCall: string;
  heroContactWhatsApp: string;
  
  searchRegion: string;
  searchType: string;
  searchStatus: string;
  searchPlaceholder: string;
  searchButton: string;
  
  aboutTitle: string;
  aboutSubtitle: string;
  aboutText1: string;
  aboutText2: string;
  aboutExperience: string;
  aboutHappyClients: string;
  aboutClosedDeals: string;
  aboutContactMe: string;
  
  servicesTitle: string;
  servicesSubtitle: string;
  serviceAchatTitle: string;
  serviceAchatDesc: string;
  serviceVenteTitle: string;
  serviceVenteDesc: string;
  serviceRechercheTitle: string;
  serviceRechercheDesc: string;
  serviceEstimationTitle: string;
  serviceEstimationDesc: string;
  serviceConseilTitle: string;
  serviceConseilDesc: string;
  serviceAdminTitle: string;
  serviceAdminDesc: string;
  
  regionsTitle: string;
  regionsSubtitle: string;
  regionsDescription: string;
  
  propertiesTitle: string;
  propertiesSubtitle: string;
  propertyBeds: string;
  propertyBaths: string;
  propertyArea: string;
  propertyPriceOnDemand: string;
  propertyTypeAppartement: string;
  propertyTypeVilla: string;
  propertyTypeStudio: string;
  propertyStatusVente: string;
  propertyStatusLocation: string; // for representation, though mostly sales
  propertyDirectWhatsApp: string;
  propertyInterested: string;
  
  whyTitle: string;
  whySubtitle: string;
  whyReason1Title: string;
  whyReason1Desc: string;
  whyReason2Title: string;
  whyReason2Desc: string;
  whyReason3Title: string;
  whyReason3Desc: string;
  whyReason4Title: string;
  whyReason4Desc: string;
  
  testimonialsTitle: string;
  testimonialsSubtitle: string;
  
  contactTitle: string;
  contactSubtitle: string;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  contactMessage: string;
  contactSend: string;
  contactSuccess: string;
  contactWorkingHours: string;
  contactFollowUs: string;
  
  welcomeConsultationTitle: string;
  welcomeConsultationText: string;
  welcomeConsultationPricingTitle: string;
  welcomeConsultationPricingText: string;

  all: string;
  anyType: string;
  anyRegion: string;
}

export interface Property {
  id: string;
  title: Record<Language, string>;
  description: Record<Language, string>;
  location: string; // Region key
  type: 'Appartement' | 'Villa' | 'Studio';
  rooms?: number;
  bathrooms?: number;
  area: number; // m²
  price?: string; // numeric or "Sur Demande" equivalent
  image: string;
  featured: boolean;
}

export interface RegionInfo {
  id: string;
  name: Record<Language, string>;
  image: string;
  description: Record<Language, string>;
  tagline: Record<Language, string>;
}
