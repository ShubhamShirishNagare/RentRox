import type { EquipmentCategorySlug } from './equipment';

export interface RelatedLinkContent {
  label: string;
  href: string;
  description?: string;
}

export interface EventsBlockContent {
  title: string;
  intro: string;
  items: string[];
}

export interface CategoryContent {
  heading: string;
  intro: string;
  metaTitle: string;
  metaDescription: string;
  overview: string[];
  useCases: string[];
  serviceLinks: RelatedLinkContent[];
  eventsBlock?: EventsBlockContent;
}

export const categoryContent: Record<EquipmentCategorySlug, CategoryContent> = {
  laptops: {
    heading: 'Laptops on Rent for Businesses',
    intro:
      'Business laptops configured to the software your team runs, available on flexible rental terms. Share your quantity, specs, and duration to receive a quotation.',
    metaTitle: 'Laptop Rental for Businesses | RENTROX',
    metaDescription:
      'Rent business laptops for onboarding, projects, training and events. Flexible terms, configured systems and support during the rental. Get a quote.',
    overview: [
      'RENTROX supplies business laptops for organisations that need capable machines without committing capital upfront. Systems can be configured to match the software your team actually runs — office suites, browsers, VPN clients, design tools, or development environments — with processor, memory, storage, and display options confirmed on quote.',
      'Typical requests include onboarding batches where every new hire needs a ready-to-use laptop on day one, project teams with a defined end date, seasonal training cohorts, and short-term coverage while purchased hardware is on order. Because rental terms are flexible, you can scale the count up or down as requirements change instead of absorbing idle assets.',
      'Renting also simplifies refresh cycles: when a configuration no longer fits the workload, you can discuss an upgrade or swap rather than managing disposal yourself. Every laptop is checked and configured before handover, and support is available during the rental period. At the end of the term, return logistics are coordinated so your IT team is not left arranging pickups unit by unit.',
    ],
    useCases: [
      'New-employee onboarding batches that need laptops ready on day one',
      'Project teams with a fixed start and end date',
      'Seasonal or contract staff requiring temporary devices',
      'Training cohorts and certification programmes',
      'Bridging coverage while purchased hardware is on order',
      'Distributed or remote staff needing standardised equipment',
    ],
    serviceLinks: [
      {
        label: 'Buy IT Equipment',
        href: '/buy/',
        description: 'Purchase laptops and other business IT hardware outright.',
      },
      {
        label: 'PC & Workstation Configuration',
        href: '/build/',
        description: 'Custom-configured systems for heavier workloads.',
      },
    ],
  },
  'desktops-workstations': {
    heading: 'Desktops & Workstations on Rent for Businesses',
    intro:
      'Office desktops and configured workstations for standard tasks and demanding workloads alike. Tell us the software your team runs and we will quote matching systems.',
    metaTitle: 'Desktop & Workstation Rental | RENTROX',
    metaDescription:
      'Rent desktops and configured workstations for office teams, engineering and design workloads. Flexible terms, tested systems and support from RENTROX.',
    overview: [
      'RENTROX offers desktop PCs and workstations for organisations that need dependable machines at desks, benches, and studios without a large upfront hardware spend. Standard office desktops cover everyday productivity work, while workstations can be configured for heavier applications such as CAD, rendering, simulation, or data analysis.',
      'Renting suits situations where demand is predictable but temporary: a new office floor being equipped ahead of a move, a call centre expansion that may scale again next year, or a project room that needs capable machines for a few months. You avoid tying up capital in equipment that may sit idle once the need passes.',
      'When a workload changes mid-term, configuration adjustments can be discussed rather than forcing an early return or a new purchase. Systems are assembled, configured, and tested before delivery so they arrive ready for your software. Support is available during the rental, and end-of-term returns are handled with clear handover steps.',
    ],
    useCases: [
      'Equipping a new office floor or branch expansion',
      'Call centre and BPO seat expansions with standardised specs',
      'Temporary replacement coverage during hardware repairs',
      'Engineering, design, and rendering workstations for fixed projects',
      'Testing and QA benches with consistent configurations',
      'Project rooms and training labs used for a defined period',
    ],
    serviceLinks: [
      {
        label: 'Buy IT Equipment',
        href: '/buy/',
        description: 'Purchase desktops, workstations, and other IT hardware.',
      },
      {
        label: 'PC & Workstation Configuration',
        href: '/build/',
        description: 'Custom builds matched to your software and workload.',
      },
      {
        label: 'Network & Support',
        href: '/network-support/',
        description: 'Networking setup and ongoing management for your site.',
      },
    ],
  },
  servers: {
    heading: 'Servers on Rent for Businesses',
    intro:
      'Tower and rack servers for staging, backups, migrations, and temporary capacity. Share your compute, memory, and storage needs for an accurate quote.',
    metaTitle: 'Server Rental for Businesses | RENTROX',
    metaDescription:
      'Rent tower and rack servers for staging, backups, migrations and temporary capacity. Quote-based pricing, configured systems and support.',
    overview: [
      'RENTROX provides tower and rack servers for organisations that need compute, memory, and storage for a defined period rather than permanently. Common scenarios include staging environments ahead of a migration, backup targets during a hardware refresh, temporary capacity while on-premises systems are repaired, and isolated lab or development environments.',
      'Server requirements are specific, so quotes are built around your actual workload: processor core range, RAM capacity, storage layout, network port needs, and the operating system your team intends to run. Sharing these details up front produces a more accurate quotation and avoids mismatched configurations.',
      'Renting servers also reduces risk around utilisation. If a project finishes early or capacity needs change, the term can be adjusted instead of leaving expensive hardware idle. Systems are checked and configured before handover, support is available during the rental period, and return coordination ensures drives and credentials are handled through agreed steps at end of term.',
    ],
    useCases: [
      'Staging environments ahead of a data centre or hardware migration',
      'Backup and disaster-recovery targets during refresh projects',
      'Temporary capacity while on-premises servers are repaired or upgraded',
      'Isolated development, testing, and QA environments',
      'Project-based workloads with a clear end date',
      'Disaster recovery drills and failover rehearsals',
    ],
    serviceLinks: [
      {
        label: 'Buy IT Equipment',
        href: '/buy/',
        description: 'Purchase servers and other business IT hardware.',
      },
      {
        label: 'Network & Support',
        href: '/network-support/',
        description: 'Networking design, setup, and ongoing management.',
      },
    ],
  },
  'networking-equipment': {
    heading: 'Networking Equipment on Rent for Businesses',
    intro:
      'Switches, routers, and access points for office expansions, temporary sites, events, and testing environments. Tell us your port and coverage needs.',
    metaTitle: 'Networking Equipment Rental | RENTROX',
    metaDescription:
      'Rent switches, routers and wireless access points for offices, events and temporary sites. Quote-based pricing and ongoing support available.',
    overview: [
      'RENTROX supplies enterprise networking hardware — switches, routers, and wireless access points — for situations where connectivity is needed quickly or for a limited period. This covers office expansions, temporary sites, conference and event connectivity, pop-up locations, and lab or testing environments where a permanent install does not make sense.',
      'Because networking requirements depend on physical layout and user count, the most useful detail you can share is your approximate device count, port or PoE needs, coverage area, and rental dates. With that information, quantities and models can be quoted accurately rather than guessed.',
      'Rental networking gear pairs naturally with setup support: devices can be configured before dispatch so they arrive ready to join your network, and ongoing management or troubleshooting can be arranged for the duration of the deployment. When the term ends, equipment is returned through coordinated pickup, and phased upgrades are possible if only part of your estate needs refreshing.',
    ],
    useCases: [
      'Temporary office sites and project locations',
      'Event and conference connectivity for attendees and staff',
      'Phased network upgrades that avoid replacing everything at once',
      'Lab, testing, and evaluation environments',
      'Office expansions ahead of a permanent refresh',
      'Backup connectivity for critical areas during works',
    ],
    serviceLinks: [
      {
        label: 'Buy IT Equipment',
        href: '/buy/',
        description: 'Purchase networking hardware outright.',
      },
      {
        label: 'Network & Support',
        href: '/network-support/',
        description: 'Network planning, setup, and ongoing management.',
      },
    ],
  },
  'projectors-events': {
    heading: 'Projectors & Event Equipment on Rent for Businesses',
    intro:
      'Projection setups for seminars, conferences, training rooms, and product demos. Share your room size, dates, and event needs for a tailored quote.',
    metaTitle: 'Projector & Event Equipment Rental | RENTROX',
    metaDescription:
      'Rent projectors and event IT equipment for seminars, conferences and workshops. Short-term and multi-day options. Request a quote.',
    overview: [
      'RENTROX supplies projection equipment and supporting IT hardware for corporate presentations, seminars, workshops, training sessions, and product demonstrations. Instead of owning projectors that sit idle between events, you can rent the setup your event actually needs — matched to room size, audience count, and ambient lighting.',
      'Event requirements are time-bound, which makes rental a practical fit: a two-day conference, a quarterly business review, a certification workshop, or a product launch all need capable presentation setups without a standing inventory commitment. Multi-day terms and repeat bookings can be discussed based on your event calendar.',
      'When requesting a quote, useful details include the event dates, venue address, approximate room size, audience count, and required inputs such as HDMI or USB-C connectivity. Accessories such as screens, cabling, and presentation peripherals can be included in the same quotation. Setup and support options are confirmed on quote, and returns are scheduled after the event concludes.',
    ],
    useCases: [
      'Conferences, seminars, and annual business meetings',
      'Training workshops and certification programmes',
      'Boardroom and leadership presentations',
      'Product launches and customer demonstrations',
      'Multi-day events needing consistent setups across venues',
      'Classroom and coaching-centre sessions on a schedule',
    ],
    serviceLinks: [
      {
        label: 'Buy IT Equipment',
        href: '/buy/',
        description: 'Purchase projectors and presentation hardware.',
      },
      {
        label: 'Network & Support',
        href: '/network-support/',
        description: 'Venue connectivity and event networking support.',
      },
    ],
    eventsBlock: {
      title: 'Events and short-term rentals',
      intro:
        'Short-term packages are available by the day or week for events that need a complete presentation setup rather than a single device.',
      items: [
        'Projectors and projection screens',
        'Laptops and presentation peripherals',
        'Presentation accessories such as adapters, clickers, and cabling',
        'Networking support for venue connectivity',
        'Setup and support options confirmed on quote',
      ],
    },
  },
  peripherals: {
    heading: 'IT Peripherals on Rent for Businesses',
    intro:
      'Monitors, printers, UPS units, docking stations, keyboards, mice, webcams, and headsets — standalone or paired with rented systems.',
    metaTitle: 'IT Peripheral Rental for Businesses | RENTROX',
    metaDescription:
      'Rent monitors, printers, scanners, UPS units, docks, keyboards, mice, webcams and headsets. Standalone or with systems. Request a quote.',
    overview: [
      'RENTROX supplies the IT peripherals that complete a workstation or office setup: monitors, printers and scanners, UPS units, docking stations, keyboards and mice, and webcams and headsets. Peripherals can be rented alongside laptops, desktops, or workstations so the entire deployment arrives as one coordinated order, or sourced standalone when only accessories are needed.',
      'Peripheral needs are often the easiest to underestimate: a new workstation order without matching monitors, a remote team needing headsets and webcams, or an office floor that needs UPS protection for its devices. Quoting peripherals together with the main systems keeps specifications compatible — for example, displays matched to docking stations and the right connectivity for each machine.',
      'Renting peripherals follows the same flexible terms as the rest of the catalogue, which suits temporary deployments, seasonal staffing, and event setups where equipment returns once the need ends. When requesting a quote, list each peripheral type and quantity along with compatibility details such as laptop ports or display inputs. Faulty units can be reported during the term under the support terms in your quotation.',
    ],
    useCases: [
      'Completing new workstation and laptop orders with matched accessories',
      'Standardising desk setups across a new team or floor',
      'Adding second monitors for dual-screen workflows',
      'UPS units for power protection during deployments',
      'Headset and webcam bundles for remote or hybrid teams',
      'Printer and scanner needs for satellite or temporary offices',
    ],
    serviceLinks: [
      {
        label: 'Buy IT Equipment',
        href: '/buy/',
        description: 'Purchase peripherals and IT hardware outright.',
      },
      {
        label: 'PC & Workstation Configuration',
        href: '/build/',
        description: 'Custom systems configured for your workload.',
      },
    ],
  },
};
