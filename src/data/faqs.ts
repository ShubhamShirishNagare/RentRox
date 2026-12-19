import type { FaqItem } from '../lib/schema';

export type FaqGroupKey =
  | 'laptops'
  | 'desktops-workstations'
  | 'servers'
  | 'networking-equipment'
  | 'projectors-events'
  | 'peripherals'
  | 'buy'
  | 'build'
  | 'network-support'
  | 'e-waste';

export const faqsByGroup: Record<FaqGroupKey, FaqItem[]> = {
  laptops: [
    {
      question: 'What details should I share to get a laptop rental quote?',
      answer:
        'Share the quantity needed, preferred processor, memory and storage range, required software or OS, rental duration, and delivery location so the team can prepare an accurate quote.',
    },
    {
      question: 'What is the minimum rental period for laptops?',
      answer:
        'The minimum rental duration depends on the order and equipment category. Current policy: [[MIN_RENTAL_PERIOD]].',
    },
    {
      question: 'Is a security deposit required when renting laptops?',
      answer:
        'Deposit requirements are confirmed during quotation based on company profile, quantity, and term. Current policy: [[DEPOSIT_POLICY]].',
    },
    {
      question: 'Can laptops be upgraded or swapped if project requirements change?',
      answer:
        'Upgrades, quantity additions, or configuration changes during an active rental can be requested through your point of contact. Terms and pricing adjustments follow [[UPGRADE_POLICY]].',
    },
    {
      question: 'How is technical support handled during a laptop rental?',
      answer:
        'If a rented laptop develops a hardware fault, report the issue with the asset identifier and symptoms. Response and replacement terms follow [[SUPPORT_SLA]].',
    },
    {
      question: 'What happens at the end of the laptop rental period?',
      answer:
        'Before the rental end date, confirm whether you plan to extend the term or schedule return pickup. Back up and remove your company data before handover; inspection terms follow [[RETURN_POLICY]].',
    },
  ],
  'desktops-workstations': [
    {
      question: 'What information helps you quote desktops or workstations?',
      answer:
        'Let us know whether systems are for standard office tasks or heavier workloads such as CAD, rendering, or data analysis, along with quantity, monitor needs, preferred specs, and duration.',
    },
    {
      question: 'Are monitors, keyboards, and mice included with desktop rentals?',
      answer:
        'Peripherals can be quoted together with desktops and workstations or excluded if you already have them. Itemised inclusions are listed clearly on each quote.',
    },
    {
      question: 'What is the minimum rental period for desktops and workstations?',
      answer:
        'Minimum commitment varies by build and quantity. Current policy: [[MIN_RENTAL_PERIOD]].',
    },
    {
      question: 'Can workstation memory or graphics be changed mid-rental?',
      answer:
        'Mid-term specification upgrades can be evaluated based on chassis compatibility and stock availability under [[UPGRADE_POLICY]].',
    },
    {
      question: 'How do deposits and invoicing work for business orders?',
      answer:
        'Billing schedules and security deposit terms are shared before order confirmation. Current policies: [[DEPOSIT_POLICY]] and [[PAYMENT_TERMS]].',
    },
    {
      question: 'What happens when the rental term ends?',
      answer:
        'You can request an extension or arrange collection of the systems. Please back up any data stored on the drives before scheduled return under [[RETURN_POLICY]].',
    },
  ],
  servers: [
    {
      question: 'What should I include in a server rental inquiry?',
      answer:
        'Share form factor preference (tower or rack), CPU core range, RAM capacity, storage layout, network port requirements, operating system needs, and expected rental duration.',
    },
    {
      question: 'What is the minimum term for renting servers?',
      answer:
        'Server rental terms depend on configuration and deployment scope. Current policy: [[MIN_RENTAL_PERIOD]].',
    },
    {
      question: 'Are security deposits required for server rentals?',
      answer:
        'Deposit requirements are determined based on hardware value and contract terms. Current policy: [[DEPOSIT_POLICY]].',
    },
    {
      question: 'Can storage or memory be scaled up during the rental?',
      answer:
        'RAM and drive expansion options depend on server bay availability and are quoted separately under [[UPGRADE_POLICY]].',
    },
    {
      question: 'How is hardware support handled for rented servers?',
      answer:
        'Hardware fault reporting and replacement procedures are defined in your rental agreement. Current support policy: [[SUPPORT_SLA]].',
    },
    {
      question: 'What should we do before returning a rented server?',
      answer:
        'Confirm your return or extension date ahead of term end, complete full backups, and remove any sensitive data and credentials from the drives. Return terms follow [[RETURN_POLICY]].',
    },
  ],
  'networking-equipment': [
    {
      question: 'Which types of networking equipment are available for rental?',
      answer:
        'Categories include switches, routers, and wireless access points for offices, temporary sites, events, and testing labs. Exact models are confirmed on quote.',
    },
    {
      question: 'What details should I share for a networking equipment quote?',
      answer:
        'Specify the required counts of switches, routers, and access points, approximate user count, port or PoE requirements, coverage needs, and rental dates.',
    },
    {
      question: 'Is there a minimum rental duration for networking gear?',
      answer:
        'Short-term event rentals and longer business terms are quoted based on scope. Current policy: [[MIN_RENTAL_PERIOD]].',
    },
    {
      question: 'Can I add extra switches or access points later?',
      answer:
        'Additional units can be requested during an active rental depending on inventory and pricing under [[UPGRADE_POLICY]].',
    },
    {
      question: 'What deposit and support terms apply to networking rentals?',
      answer:
        'Deposit details are listed in your quotation under [[DEPOSIT_POLICY]], and hardware fault support follows [[SUPPORT_SLA]].',
    },
    {
      question: 'What happens at the end of a networking rental?',
      answer:
        'Back up any device configurations you want to keep, reset or remove site-specific credentials as agreed, and coordinate return pickup under [[RETURN_POLICY]].',
    },
  ],
  'projectors-events': [
    {
      question: 'What information do you need to quote projectors for an event?',
      answer:
        'Share event dates, approximate room size, audience count, ambient lighting conditions, required input connections, and venue address.',
    },
    {
      question: 'What is the minimum rental duration for projectors?',
      answer:
        'Projector rentals can be quoted for single events or multi-day programs based on availability. Current policy: [[MIN_RENTAL_PERIOD]].',
    },
    {
      question: 'How is a deposit handled for event rentals?',
      answer:
        'Deposit and payment terms are confirmed in advance with your quote. Current policies: [[DEPOSIT_POLICY]] and [[PAYMENT_TERMS]].',
    },
    {
      question: 'Can we rent additional units or accessories if the event grows?',
      answer:
        'Changes to unit counts or cabling needs can be requested prior to dispatch subject to stock under [[UPGRADE_POLICY]].',
    },
    {
      question: 'What if a projector encounters a technical issue during use?',
      answer:
        'Contact support promptly with the issue details so troubleshooting or next steps can be coordinated under [[SUPPORT_SLA]].',
    },
    {
      question: 'How does return handover work after the event ends?',
      answer:
        'Ensure all supplied power cables, remotes, and adapters are packed with the unit for scheduled collection under [[RETURN_POLICY]].',
    },
  ],
  peripherals: [
    {
      question: 'Which IT peripherals can be requested?',
      answer:
        'Available categories include monitors, printers and scanners, UPS units, docking stations, keyboards and mice, and webcams and headsets.',
    },
    {
      question: 'What should I share when requesting a peripheral quote?',
      answer:
        'List each peripheral type and quantity, compatibility details such as laptop ports or display inputs, rental duration, and whether peripherals are paired with rented systems.',
    },
    {
      question: 'What is the minimum rental term for peripherals?',
      answer:
        'Peripherals rented alongside systems typically align with the main order term, and standalone terms follow [[MIN_RENTAL_PERIOD]].',
    },
    {
      question: 'Do deposit requirements apply to peripheral rentals?',
      answer:
        'Security deposit applicability depends on total order value and account status under [[DEPOSIT_POLICY]].',
    },
    {
      question: 'Can faulty peripherals be replaced during the rental?',
      answer:
        'Report hardware defects with item details to arrange troubleshooting or replacement according to [[SUPPORT_SLA]].',
    },
    {
      question: 'What should be checked before returning peripherals?',
      answer:
        'Include original power adapters, USB cables, stands, and dongles packed cleanly for pickup. Final inspection follows [[RETURN_POLICY]].',
    },
  ],
  buy: [
    {
      question: 'Which IT equipment categories can be purchased through RENTROX?',
      answer:
        'You can request quotes to buy laptops, desktops, workstations, servers, switches, routers, access points, projectors, and IT peripherals.',
    },
    {
      question: 'Why are prices shown as Request a quote instead of fixed rates?',
      answer:
        'Hardware pricing depends on configuration, stock availability, order volume, and supplier rates at the time of inquiry. Requesting a quote ensures you receive current pricing.',
    },
    {
      question: 'What should I share for a purchase quotation?',
      answer:
        'Share item categories, target specifications or preferred models, quantity, billing details, and delivery destination within [[SERVICE_AREA]].',
    },
    {
      question: 'How are warranty and after-sales support handled?',
      answer:
        'Warranty coverage depends on the item and condition quoted (new or business-grade) and is stated on each quotation under [[WARRANTY_TERMS]].',
    },
    {
      question: 'What payment terms apply to IT hardware purchases?',
      answer:
        'Accepted payment methods and billing terms are confirmed on your proforma invoice. Current policy: [[PAYMENT_TERMS]].',
    },
    {
      question: 'What are the expected dispatch and delivery timelines?',
      answer:
        'Dispatch depends on stock status and configuration requirements. Current estimate policy: [[DELIVERY_TIMELINE]].',
    },
  ],
  build: [
    {
      question: 'What does PC and workstation configuration cover?',
      answer:
        'It covers component selection guidance, assembly, firmware and driver setup, basic testing, and optional operating system or software readiness matched to your brief.',
    },
    {
      question: 'What details should I provide before asking for a build quote?',
      answer:
        'Describe the primary applications, number of monitors, target budget range, preferred form factor, storage needs, and quantity required.',
    },
    {
      question: 'Can you configure systems for specific software workloads?',
      answer:
        'Yes. Sharing the exact software list and workload size helps ensure memory, processor, graphics, and storage recommendations match practical requirements.',
    },
    {
      question: 'How is hardware warranty managed for configured systems?',
      answer:
        'Warranty coverage for assembled components is specified on the quotation and follows [[WARRANTY_TERMS]].',
    },
    {
      question: 'Can configured PCs or workstations be upgraded later?',
      answer:
        'If future expansion is important, mention it during scoping so compatible motherboards, power supplies, and chassis options are quoted.',
    },
    {
      question: 'What is the typical turnaround time for custom configurations?',
      answer:
        'Build timelines depend on component availability, quantity, and testing scope. Current estimate policy: [[DELIVERY_TIMELINE]].',
    },
  ],
  'network-support': [
    {
      question: 'What network services are included under Network & Support?',
      answer:
        'Services cover network planning, configuration and rollout of switches, routers, and access points, ongoing monitoring or troubleshooting, and general business network management.',
    },
    {
      question: 'What should I share when requesting a network quote?',
      answer:
        'Provide approximate floor count or layout details, user and device counts, existing ISP and hardware setup, and the specific issues or goals you want addressed.',
    },
    {
      question: 'Can we combine network equipment rental with setup support?',
      answer:
        'Yes. Temporary or permanent deployments can be quoted with both hardware and setup or management services listed as separate line items.',
    },
    {
      question: 'How is ongoing support and issue escalation handled?',
      answer:
        'Support hours, response expectations, and remote versus on-site procedures are agreed in the service scope under [[SUPPORT_SLA]].',
    },
    {
      question: 'Do you support network upgrades without replacing everything at once?',
      answer:
        'Phased upgrades are commonly scoped after reviewing your current hardware inventory, cabling readiness, and downtime constraints.',
    },
    {
      question: 'How are site visits and service locations handled?',
      answer:
        'On-site work depends on scope and location. Current service coverage details: [[SERVICE_AREA]].',
    },
  ],
  'e-waste': [
    {
      question: 'What does RENTROX do with collected e-waste?',
      answer:
        'RENTROX handles collection and handover to authorised recyclers. RENTROX does not recycle, refurbish, or destroy e-waste directly.',
    },
    {
      question: 'What types of equipment can be included in an e-waste pickup?',
      answer:
        'Typical items include retired laptops, desktops, servers, networking hardware, monitors, printers, cables, UPS units, and related office IT electronics.',
    },
    {
      question: 'What details should I share to request e-waste collection?',
      answer:
        'Share an approximate item list with quantities, pickup address, floor and lift access notes, and preferred collection dates.',
    },
    {
      question: 'Is there a minimum quantity or pickup fee?',
      answer:
        'Minimum pickup requirements and any collection charges depend on inventory volume and location. Current policies: [[PICKUP_MIN_QUANTITY]] and [[EWASTE_FEE_POLICY]].',
    },
    {
      question: 'What documentation is provided after collection?',
      answer:
        'Handover records depend on the recycler workflow and collection scope. Current documentation policy: [[HANDOVER_DOCUMENTS]].',
    },
    {
      question: 'What should our team do before handing over retired devices?',
      answer:
        'Back up any records you need to retain, sign out of accounts, remove SIM cards or external media, and complete your organisation data removal steps prior to pickup.',
    },
  ],
};
