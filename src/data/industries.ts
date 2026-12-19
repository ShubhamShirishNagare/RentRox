export interface IndustryItem {
  slug: string;
  name: string;
  description: string;
  typicalEquipment: string[];
  icon: string;
}

export const industries: IndustryItem[] = [
  {
    slug: 'it-services',
    name: 'IT Services',
    description:
      'Support project-based hiring, onboarding waves, testing environments, and distributed engineering teams with flexible device allocation.',
    typicalEquipment: ['Laptops', 'Monitors and docks', 'Workstations', 'Servers for staging'],
    icon: 'cpu',
  },
  {
    slug: 'bpo-call-centres',
    name: 'BPO and Call Centres',
    description:
      'Equip multi-seat floors quickly with standardised desktops, dependable headsets, network switching, and backup power readiness.',
    typicalEquipment: ['Desktops', 'Monitors', 'Headsets', 'Switches and UPS'],
    icon: 'headset',
  },
  {
    slug: 'education-training',
    name: 'Education and Training Institutes',
    description:
      'Run computer labs, certification workshops, and seasonal training cohorts without committing upfront capital to idle hardware.',
    typicalEquipment: ['Laptops', 'Desktop labs', 'Projectors', 'Access points'],
    icon: 'graduation',
  },
  {
    slug: 'architecture-design',
    name: 'Architecture and Design',
    description:
      'Match CAD, 3D modelling, and rendering workloads with configured workstations and colour-capable display setups.',
    typicalEquipment: ['Workstations', 'High-resolution monitors', 'Docking stations', 'Network storage servers'],
    icon: 'compass',
  },
  {
    slug: 'media-events',
    name: 'Media and Events',
    description:
      'Prepare conferences, seminars, registration desks, and production workflows with short-term display, compute, and networking setups.',
    typicalEquipment: ['Projectors', 'Laptops', 'Routers and access points', 'Printers and scanners'],
    icon: 'film',
  },
  {
    slug: 'manufacturing',
    name: 'Manufacturing',
    description:
      'Maintain office floors, engineering desks, and connected site operations with durable hardware, managed networking, and organised IT refresh.',
    typicalEquipment: ['Desktops', 'Workstations', 'Switches and routers', 'UPS units'],
    icon: 'factory',
  },
  {
    slug: 'banking-finance',
    name: 'Banking and Finance',
    description:
      'Support branch operations, audit teams, and back-office desks with consistent hardware configurations and structured e-waste handover.',
    typicalEquipment: ['Laptops and desktops', 'Monitors', 'Printers and scanners', 'Networking equipment'],
    icon: 'bank',
  },
  {
    slug: 'startups',
    name: 'Startups',
    description:
      'Scale equipment as headcount grows, mixing rented laptops for new hires with purchased or custom-configured systems for core teams.',
    typicalEquipment: ['Laptops', 'Docking stations', 'Keyboards and mice', 'Access points'],
    icon: 'rocket',
  },
];
