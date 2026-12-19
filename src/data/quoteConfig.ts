export type QuoteServiceKey =
  | 'rent'
  | 'buy'
  | 'configure'
  | 'network'
  | 'ewaste'
  | 'other';

export type QuoteFieldType =
  | 'text'
  | 'number'
  | 'select'
  | 'textarea'
  | 'checkbox-group'
  | 'date';

export interface QuoteFieldOption {
  value: string;
  label: string;
}

export interface QuoteFieldDefinition {
  name: string;
  label: string;
  type: QuoteFieldType;
  required?: boolean;
  placeholder?: string;
  helpText?: string;
  options?: QuoteFieldOption[];
}

export interface QuoteServiceConfig {
  key: QuoteServiceKey;
  label: string;
  description: string;
  fields: QuoteFieldDefinition[];
}

export const quoteServices: QuoteServiceConfig[] = [
  {
    key: 'rent',
    label: 'Rent IT Equipment',
    description: 'Laptops, desktops, workstations, servers, networking gear, projectors, or peripherals.',
    fields: [
      {
        name: 'equipmentCategory',
        label: 'Equipment category',
        type: 'select',
        required: true,
        options: [
          { value: 'laptops', label: 'Laptops' },
          { value: 'desktops-workstations', label: 'Desktops & Workstations' },
          { value: 'servers', label: 'Servers' },
          { value: 'networking-equipment', label: 'Networking Equipment (switches, routers, access points)' },
          { value: 'projectors-events', label: 'Projectors & Events' },
          { value: 'peripherals', label: 'Peripherals' },
        ],
      },
      {
        name: 'item',
        label: 'Preferred model or item (optional)',
        type: 'text',
        placeholder: 'For example, model name or basic specs',
      },
      {
        name: 'quantity',
        label: 'Quantity needed',
        type: 'number',
        required: true,
        placeholder: 'Enter number of units',
      },
      {
        name: 'rentalDuration',
        label: 'Expected rental duration',
        type: 'text',
        required: true,
        placeholder: 'For example, 3 days, 1 month, 6 months',
      },
      {
        name: 'startDate',
        label: 'Preferred start date (optional)',
        type: 'date',
      },
      {
        name: 'deliveryLocation',
        label: 'Delivery city and state',
        type: 'text',
        required: true,
        placeholder: 'Enter city and state',
      },
    ],
  },
  {
    key: 'buy',
    label: 'Buy IT Equipment',
    description: 'Quote-based purchase of laptops, desktops, servers, networking, projectors, or peripherals.',
    fields: [
      {
        name: 'equipmentCategory',
        label: 'Equipment category',
        type: 'select',
        required: true,
        options: [
          { value: 'laptops', label: 'Laptops' },
          { value: 'desktops-workstations', label: 'Desktops & Workstations' },
          { value: 'servers', label: 'Servers' },
          { value: 'networking-equipment', label: 'Networking Equipment' },
          { value: 'projectors-events', label: 'Projectors & Events' },
          { value: 'peripherals', label: 'Peripherals' },
          { value: 'mixed', label: 'Multiple categories' },
        ],
      },
      {
        name: 'quantity',
        label: 'Quantity needed',
        type: 'number',
        required: true,
        placeholder: 'Enter number of units',
      },
      {
        name: 'specifications',
        label: 'Target specifications or preferred models',
        type: 'textarea',
        required: true,
        placeholder: 'Share CPU, RAM, storage, display size, or model preferences',
      },
      {
        name: 'deliveryLocation',
        label: 'Delivery city and state',
        type: 'text',
        required: true,
        placeholder: 'Enter city and state',
      },
    ],
  },
  {
    key: 'configure',
    label: 'Build & Configure PCs / Workstations',
    description: 'Custom configuration of desktop PCs and workstations matched to your workload.',
    fields: [
      {
        name: 'systemType',
        label: 'System type',
        type: 'select',
        required: true,
        options: [
          { value: 'office-desktop', label: 'Office Desktop PC' },
          { value: 'workstation', label: 'Workstation' },
          { value: 'custom-mixed', label: 'Mixed / Not sure yet' },
        ],
      },
      {
        name: 'quantity',
        label: 'Number of systems',
        type: 'number',
        required: true,
        placeholder: 'Enter number of systems',
      },
      {
        name: 'workload',
        label: 'Primary software or workload',
        type: 'textarea',
        required: true,
        placeholder: 'For example, office apps, software development, CAD, or rendering',
      },
      {
        name: 'monitorRequirement',
        label: 'Do you also need monitors or peripherals?',
        type: 'select',
        options: [
          { value: 'yes', label: 'Yes' },
          { value: 'no', label: 'No' },
          { value: 'unsure', label: 'Not sure yet' },
        ],
      },
    ],
  },
  {
    key: 'network',
    label: 'Network Solutions & Management',
    description: 'Office network setup, switching, routing, wireless access points, and ongoing management.',
    fields: [
      {
        name: 'requirementType',
        label: 'Type of requirement',
        type: 'select',
        required: true,
        options: [
          { value: 'new-setup', label: 'New office network setup' },
          { value: 'upgrade', label: 'Upgrade existing network' },
          { value: 'management', label: 'Ongoing network management and support' },
          { value: 'troubleshooting', label: 'Troubleshooting' },
        ],
      },
      {
        name: 'userCount',
        label: 'Approximate user or device count',
        type: 'number',
        placeholder: 'Enter approximate count',
      },
      {
        name: 'siteLocation',
        label: 'Site city and state',
        type: 'text',
        required: true,
        placeholder: 'Enter city and state',
      },
      {
        name: 'networkDetails',
        label: 'Brief description of setup or issue',
        type: 'textarea',
        required: true,
        placeholder: 'Share floor count, current hardware if known, and goals',
      },
    ],
  },
  {
    key: 'ewaste',
    label: 'E-Waste Collection',
    description: 'Collection and handover to authorised recyclers for retired business IT equipment.',
    fields: [
      {
        name: 'itemCategories',
        label: 'Equipment categories for collection',
        type: 'checkbox-group',
        required: true,
        options: [
          { value: 'laptops', label: 'Laptops' },
          { value: 'desktops', label: 'Desktops and workstations' },
          { value: 'servers', label: 'Servers' },
          { value: 'networking', label: 'Networking equipment' },
          { value: 'monitors', label: 'Monitors and displays' },
          { value: 'printers-ups', label: 'Printers, scanners, and UPS units' },
          { value: 'other-it', label: 'Other IT peripherals and cables' },
        ],
      },
      {
        name: 'estimatedQuantity',
        label: 'Approximate total quantity',
        type: 'text',
        required: true,
        placeholder: 'For example, 15 laptops and 5 monitors',
      },
      {
        name: 'pickupLocation',
        label: 'Pickup city and state',
        type: 'text',
        required: true,
        placeholder: 'Enter city and state',
      },
      {
        name: 'accessNotes',
        label: 'Building access notes (optional)',
        type: 'textarea',
        placeholder: 'Floor number, service lift availability, preferred pickup window',
      },
    ],
  },
  {
    key: 'other',
    label: 'Other Services',
    description: 'General business inquiries, mixed requirements, or CCTV installation.',
    fields: [
      {
        name: 'otherTopic',
        label: 'Service topic',
        type: 'select',
        required: true,
        options: [
          { value: 'mixed-requirement', label: 'Combined rental, purchase, or support' },
          { value: 'cctv', label: 'CCTV installation' },
          { value: 'general', label: 'General inquiry' },
        ],
      },
      {
        name: 'details',
        label: 'Requirement details',
        type: 'textarea',
        required: true,
        placeholder: 'Describe what you need and your target location',
      },
    ],
  },
];

/** Feature flags for quote form options that are not yet public. */
export const quoteFeatureFlags = {
  /** Show a refurbished/business-grade condition option on the Buy flow. */
  showRefurbishedOption: false,
} as const;

export function getQuoteServiceConfig(key: string | null | undefined): QuoteServiceConfig | undefined {
  if (!key) return undefined;
  return quoteServices.find((service) => service.key === key);
}
