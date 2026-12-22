/**
 * Centralized site configuration for KTH Tours (Phase 1 Showcase).
 * Update placeholder values below once official company details are confirmed.
 * Keeping contact details, branding, and URLs here allows seamless updates
 * and prepares the codebase for Phase 2 booking platform integration.
 */

export interface SocialLinkConfig {
  platform: 'instagram' | 'facebook' | 'x' | 'youtube' | 'linkedin';
  label: string;
  /** Leave empty or '#' until official account URL is confirmed */
  url: string;
  isConfigured: boolean;
}

export interface SiteConfig {
  brand: {
    name: string;
    /** Set official logo path (e.g. '/images/kth-logo.svg') when ready to replace text mark */
    logoUrl: string | null;
    logoAlt: string;
    tagline: string;
    shortDescription: string;
  };
  seo: {
    canonicalUrl: string;
  };
  contact: {
    /**
     * PLACEHOLDER WhatsApp number (international digits only, no '+' or spaces).
     * Replace with KTH Tours' official WhatsApp Business number before launch.
     */
    whatsappNumber: string;
    /** Display-friendly phone placeholder shown on the Contact page and Footer */
    phoneDisplay: string;
    /** Indicates contact phone/WhatsApp is still a placeholder */
    isPhonePlaceholder: boolean;
    /** Email placeholder — replace with official company email */
    email: string;
    isEmailPlaceholder: boolean;
    /** Office location placeholder — replace with confirmed physical address */
    officeLocation: string;
    isOfficePlaceholder: boolean;
    /**
     * Optional Google Maps embed URL (https://www.google.com/maps/embed?...).
     * Leave empty until the official office location is confirmed.
     */
    googleMapsEmbedUrl: string;
    /** Default prefilled WhatsApp inquiry message */
    defaultWhatsAppMessage: string;
  };
  about: {
    heading: string;
    /** Editable placeholder narrative — update with official history and mission */
    paragraphs: string[];
    missionPlaceholder: string;
    visionPlaceholder: string;
    editorialNote: string;
  };
  socialLinks: SocialLinkConfig[];
  navigation: {
    label: string;
    href: string;
  }[];
  /** Phase 2 feature flags (inactive in Phase 1) */
  phase2: {
    bookingEnabled: boolean;
    accountsEnabled: boolean;
    liveAvailabilityEnabled: boolean;
  };
}

export const siteConfig: SiteConfig = {
  brand: {
    name: 'KTH Tours',
    logoUrl: null,
    logoAlt: 'KTH Tours',
    tagline: 'Thoughtfully crafted journeys across East Africa.',
    shortDescription:
      'KTH Tours creates memorable travel experiences connecting visitors with Africa’s remarkable landscapes, wildlife habitats, and cultural heritage.',
  },
  seo: {
    canonicalUrl: 'https://www.kthtours-example.com/',
  },
  contact: {
    whatsappNumber: '000000000000',
    phoneDisplay: '+000 000 000 000 (Placeholder)',
    isPhonePlaceholder: true,
    email: 'inquiries@kthtours-placeholder.com',
    isEmailPlaceholder: true,
    officeLocation: 'Office location to be announced once confirmed',
    isOfficePlaceholder: true,
    googleMapsEmbedUrl: '',
    defaultWhatsAppMessage:
      'Hello KTH Tours, I would like to inquire about planning an African safari or tour experience.',
  },
  about: {
    heading: 'Travel rooted in curiosity, care, and respect for the land.',
    paragraphs: [
      'KTH Tours is a tourism and travel company dedicated to helping travelers experience the landscapes, wildlife, and welcoming communities of Africa. Every itinerary is approached as a personal journey rather than a fixed checklist.',
      'This profile serves as editable placeholder copy while KTH Tours finalizes its official company story, founding background, and mission statement. Our focus remains straightforward: thoughtful planning, attentive service, and meaningful connections with the destinations we share.',
    ],
    missionPlaceholder:
      'Editable mission placeholder: To design unhurried, responsible travel experiences that honor local environments and leave travelers with lasting memories.',
    visionPlaceholder:
      'Editable vision placeholder: To be a trusted travel companion for travelers discovering the beauty, wildlife, and culture of Africa.',
    editorialNote:
      'Company background details, official contact numbers, and office location are ready to be updated inside site configuration as soon as they are finalized.',
  },
  socialLinks: [
    {
      platform: 'instagram',
      label: 'Instagram',
      url: '',
      isConfigured: false,
    },
    {
      platform: 'facebook',
      label: 'Facebook',
      url: '',
      isConfigured: false,
    },
    {
      platform: 'x',
      label: 'X',
      url: '',
      isConfigured: false,
    },
    {
      platform: 'youtube',
      label: 'YouTube',
      url: '',
      isConfigured: false,
    },
  ],
  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Destinations', href: '#destinations' },
    { label: 'Tours', href: '#tours' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Contact', href: '#contact' },
  ],
  phase2: {
    bookingEnabled: false,
    accountsEnabled: false,
    liveAvailabilityEnabled: false,
  },
};
