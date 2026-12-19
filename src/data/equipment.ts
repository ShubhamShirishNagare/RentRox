export type EquipmentCategorySlug =
  | 'laptops'
  | 'desktops-workstations'
  | 'servers'
  | 'networking-equipment'
  | 'projectors-events'
  | 'peripherals';

export interface EquipmentItem {
  slug: string;
  name: string;
  specs: string[];
  price: number | null;
  placeholder: boolean;
  subType?: string;
}

export interface EquipmentCategory {
  slug: EquipmentCategorySlug;
  name: string;
  href: string;
  icon: string;
  intro: string;
  subTypes?: string[];
  items: EquipmentItem[];
}

export const equipmentCategories: EquipmentCategory[] = [
  {
    slug: 'laptops',
    name: 'Laptops',
    href: '/rent/laptops/',
    icon: 'laptop',
    intro:
      'Business laptops available for short-term and long-term rental to support team onboarding, remote staff, training batches, and project rollouts. Exact configurations and availability are confirmed on quote.',
    items: [
      {
        slug: 'laptop-model-1',
        name: '[[LAPTOP_MODEL_1]]',
        specs: ['[[CPU]]', '[[RAM]]', '[[STORAGE]]'],
        price: null,
        placeholder: true,
      },
      {
        slug: 'laptop-model-2',
        name: '[[LAPTOP_MODEL_2]]',
        specs: ['[[CPU]]', '[[RAM]]', '[[STORAGE]]'],
        price: null,
        placeholder: true,
      },
      {
        slug: 'laptop-model-3',
        name: '[[LAPTOP_MODEL_3]]',
        specs: ['[[CPU]]', '[[RAM]]', '[[STORAGE]]'],
        price: null,
        placeholder: true,
      },
    ],
  },
  {
    slug: 'desktops-workstations',
    name: 'Desktops & Workstations',
    href: '/rent/desktops-workstations/',
    icon: 'desktop',
    intro:
      'Desktop systems and high-performance workstations for office floors, engineering teams, design studios, and data-heavy tasks. Share your workload requirements so the right configuration can be quoted.',
    items: [
      {
        slug: 'desktop-model-1',
        name: '[[DESKTOP_MODEL_1]]',
        specs: ['[[CPU]]', '[[RAM]]', '[[STORAGE]]'],
        price: null,
        placeholder: true,
      },
      {
        slug: 'desktop-model-2',
        name: '[[DESKTOP_MODEL_2]]',
        specs: ['[[CPU]]', '[[RAM]]', '[[STORAGE]]'],
        price: null,
        placeholder: true,
      },
      {
        slug: 'workstation-model-1',
        name: '[[WORKSTATION_MODEL_1]]',
        specs: ['[[CPU]]', '[[RAM]]', '[[GPU]]', '[[STORAGE]]'],
        price: null,
        placeholder: true,
      },
    ],
  },
  {
    slug: 'servers',
    name: 'Servers',
    href: '/rent/servers/',
    icon: 'server',
    intro:
      'Tower and rack server rentals suited for staging environments, temporary migrations, backups, and on-premises workloads. Configurations are quoted based on compute, memory, and storage needs.',
    items: [
      {
        slug: 'server-model-1',
        name: '[[SERVER_MODEL_1]]',
        specs: ['[[CPU]]', '[[RAM]]', '[[STORAGE]]'],
        price: null,
        placeholder: true,
      },
      {
        slug: 'server-model-2',
        name: '[[SERVER_MODEL_2]]',
        specs: ['[[CPU]]', '[[RAM]]', '[[STORAGE]]'],
        price: null,
        placeholder: true,
      },
      {
        slug: 'server-model-3',
        name: '[[SERVER_MODEL_3]]',
        specs: ['[[CPU]]', '[[RAM]]', '[[STORAGE]]'],
        price: null,
        placeholder: true,
      },
    ],
  },
  {
    slug: 'networking-equipment',
    name: 'Networking Equipment',
    href: '/rent/networking-equipment/',
    icon: 'network',
    intro:
      'Enterprise networking hardware for office expansions, temporary sites, conferences, and testing environments, covering switches, routers, and access points.',
    subTypes: ['Switches', 'Routers', 'Access Points'],
    items: [
      {
        slug: 'network-switch-1',
        name: '[[NETWORK_SWITCH_MODEL_1]]',
        subType: 'Switches',
        specs: ['[[PORTS]]', '[[SPEED]]', '[[MANAGEMENT_TYPE]]'],
        price: null,
        placeholder: true,
      },
      {
        slug: 'network-router-1',
        name: '[[NETWORK_ROUTER_MODEL_1]]',
        subType: 'Routers',
        specs: ['[[THROUGHPUT]]', '[[WAN_PORTS]]', '[[VPN_SUPPORT]]'],
        price: null,
        placeholder: true,
      },
      {
        slug: 'access-point-1',
        name: '[[ACCESS_POINT_MODEL_1]]',
        subType: 'Access Points',
        specs: ['[[WIFI_STANDARD]]', '[[BANDS]]', '[[MOUNT_TYPE]]'],
        price: null,
        placeholder: true,
      },
    ],
  },
  {
    slug: 'projectors-events',
    name: 'Projectors & Events',
    href: '/rent/projectors-events/',
    icon: 'projector',
    intro:
      'Projection equipment for corporate presentations, seminars, workshops, and training rooms. Request a quote with your room size, lighting conditions, and event dates.',
    items: [
      {
        slug: 'projector-model-1',
        name: '[[PROJECTOR_MODEL_1]]',
        specs: ['[[BRIGHTNESS]]', '[[RESOLUTION]]', '[[INPUTS]]'],
        price: null,
        placeholder: true,
      },
      {
        slug: 'projector-model-2',
        name: '[[PROJECTOR_MODEL_2]]',
        specs: ['[[BRIGHTNESS]]', '[[RESOLUTION]]', '[[INPUTS]]'],
        price: null,
        placeholder: true,
      },
      {
        slug: 'projector-model-3',
        name: '[[PROJECTOR_MODEL_3]]',
        specs: ['[[BRIGHTNESS]]', '[[RESOLUTION]]', '[[INPUTS]]'],
        price: null,
        placeholder: true,
      },
    ],
  },
  {
    slug: 'peripherals',
    name: 'Peripherals',
    href: '/rent/peripherals/',
    icon: 'peripherals',
    intro:
      'Essential IT peripherals to complete workstation and office setups, including monitors, printers and scanners, UPS, docking stations, keyboards and mice, and webcams and headsets.',
    subTypes: [
      'Monitors',
      'Printers and scanners',
      'UPS',
      'Docking stations',
      'Keyboards and mice',
      'Webcams and headsets',
    ],
    items: [
      {
        slug: 'peripheral-item-1',
        name: '[[PERIPHERAL_MODEL_1]]',
        subType: 'Monitors',
        specs: ['[[SIZE]]', '[[RESOLUTION]]', '[[CONNECTIVITY]]'],
        price: null,
        placeholder: true,
      },
      {
        slug: 'peripheral-item-2',
        name: '[[PERIPHERAL_MODEL_2]]',
        subType: 'Printers and scanners',
        specs: ['[[TYPE]]', '[[OUTPUT_SPEED]]', '[[CONNECTIVITY]]'],
        price: null,
        placeholder: true,
      },
      {
        slug: 'peripheral-item-3',
        name: '[[PERIPHERAL_MODEL_3]]',
        subType: 'UPS',
        specs: ['[[CAPACITY]]', '[[BACKUP_TYPE]]', '[[OUTLETS]]'],
        price: null,
        placeholder: true,
      },
    ],
  },
];

export function getEquipmentCategory(slug: EquipmentCategorySlug): EquipmentCategory | undefined {
  return equipmentCategories.find((cat) => cat.slug === slug);
}
