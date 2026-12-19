export interface NavItem {
  label: string;
  href: string;
}

export const rentSubNav: NavItem[] = [
  { label: 'Laptops', href: '/rent/laptops/' },
  { label: 'Desktops & Workstations', href: '/rent/desktops-workstations/' },
  { label: 'Servers', href: '/rent/servers/' },
  { label: 'Networking Equipment', href: '/rent/networking-equipment/' },
  { label: 'Projectors & Events', href: '/rent/projectors-events/' },
  { label: 'Peripherals', href: '/rent/peripherals/' },
];

export const mainNavLinks: NavItem[] = [
  { label: 'Buy', href: '/buy/' },
  { label: 'Build', href: '/build/' },
  { label: 'Network & Support', href: '/network-support/' },
  { label: 'E-Waste', href: '/e-waste/' },
  { label: 'Industries', href: '/industries/' },
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/contact/' },
];

export const footerServicesLinks: NavItem[] = [
  { label: 'Rent', href: '/rent/' },
  { label: 'Buy', href: '/buy/' },
  { label: 'Build', href: '/build/' },
  { label: 'Network & Support', href: '/network-support/' },
  { label: 'E-Waste', href: '/e-waste/' },
];

export const footerCompanyLinks: NavItem[] = [
  { label: 'About', href: '/about/' },
  { label: 'Industries', href: '/industries/' },
  { label: 'Blog', href: '/blog/' },
  { label: 'Contact', href: '/contact/' },
];

export const footerLegalLinks: NavItem[] = [
  { label: 'Privacy Policy', href: '/privacy-policy/' },
  { label: 'Terms', href: '/terms/' },
];

export const quoteLink: NavItem = {
  label: 'Get a Quote',
  href: '/get-a-quote/',
};

export const cctvLink: NavItem = {
  label: 'CCTV Installation',
  href: '/cctv/',
};
