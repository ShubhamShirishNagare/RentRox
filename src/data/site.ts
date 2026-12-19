export interface AddressConfig {
  street: string;
  city: string;
  state: string;
  pincode: string;
}

export interface SocialLinksConfig {
  linkedin: string;
  facebook: string;
  instagram: string;
  youtube: string;
  x: string;
}

export interface SiteConfig {
  name: string;
  descriptor: string;
  url: string;
  phone: string;
  /** Digits only when real (with country code, e.g. 919876543210). */
  whatsappNumber: string;
  whatsappDefaultMessage: string;
  email: string;
  supportEmail: string;
  address: AddressConfig;
  gstNumber: string;
  companyLegalName: string;
  serviceArea: string;
  businessHours: string;
  yearsInBusiness: string;
  social: SocialLinksConfig;
  googleAnalyticsId: string;
  showTestimonials: boolean;
  showBrandLogos: boolean;
  showCertifications: boolean;
  showClientLogos: boolean;
  showTeam: boolean;
}

export const siteConfig: SiteConfig = {
  name: 'RENTROX',
  descriptor: 'IT Solutions & IT Services',
  url: 'https://www.rentroxitsolutions.com',
  phone: '[[PHONE]]',
  whatsappNumber: '[[WHATSAPP_NUMBER]]',
  whatsappDefaultMessage: 'Hello RENTROX, I would like a quote.',
  email: '[[EMAIL]]',
  supportEmail: '[[SUPPORT_EMAIL]]',
  address: {
    street: '[[ADDRESS_STREET]]',
    city: '[[ADDRESS_CITY]]',
    state: '[[ADDRESS_STATE]]',
    pincode: '[[ADDRESS_PINCODE]]',
  },
  gstNumber: '[[GST_NUMBER]]',
  companyLegalName: '[[LEGAL_NAME]]',
  serviceArea: '[[SERVICE_AREA]]',
  businessHours: '[[BUSINESS_HOURS]]',
  yearsInBusiness: '[[YEARS]]',
  social: {
    linkedin: '[[URL]]',
    facebook: '[[URL]]',
    instagram: '[[URL]]',
    youtube: '[[URL]]',
    x: '[[URL]]',
  },
  googleAnalyticsId: '',
  showTestimonials: false,
  showBrandLogos: false,
  showCertifications: false,
  showClientLogos: false,
  showTeam: false,
};
