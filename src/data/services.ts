export type ServiceSlug =
  | 'rent'
  | 'buy'
  | 'build'
  | 'network-support'
  | 'e-waste'
  | 'cctv';

export interface ServiceItem {
  slug: ServiceSlug;
  name: string;
  shortDescription: string;
  href: string;
  icon: string;
  showOnHome: boolean;
}

export const services: ServiceItem[] = [
  {
    slug: 'rent',
    name: 'IT Equipment Rental',
    shortDescription:
      'Rent laptops, desktops, workstations, servers, networking hardware, projectors, and peripherals for business projects, onboarding, and events.',
    href: '/rent/',
    icon: 'laptop',
    showOnHome: true,
  },
  {
    slug: 'buy',
    name: 'IT Sales & Reselling',
    shortDescription:
      'Source new or business-grade IT hardware across laptops, desktops, servers, networking equipment, projectors, and peripherals with quote-based pricing.',
    href: '/buy/',
    icon: 'shopping-bag',
    showOnHome: true,
  },
  {
    slug: 'build',
    name: 'PC & Workstation Configuration',
    shortDescription:
      'Custom configuration and assembly of desktop PCs and workstations matched to your software, memory, storage, and display requirements.',
    href: '/build/',
    icon: 'cpu',
    showOnHome: true,
  },
  {
    slug: 'network-support',
    name: 'Network & Support',
    shortDescription:
      'Planning, deployment, and ongoing management of office networks including switching, routing, wireless access points, and troubleshooting.',
    href: '/network-support/',
    icon: 'network',
    showOnHome: true,
  },
  {
    slug: 'e-waste',
    name: 'E-Waste Collection',
    shortDescription:
      'Structured collection and handover to authorised recyclers for retired business IT equipment and electronics.',
    href: '/e-waste/',
    icon: 'recycle',
    showOnHome: true,
  },
  {
    slug: 'cctv',
    name: 'CCTV Installation',
    shortDescription:
      'Basic camera setup and installation offered as an additional side service on request.',
    href: '/cctv/',
    icon: 'camera',
    showOnHome: false,
  },
];

export const homeServices = services.filter((service) => service.showOnHome);
