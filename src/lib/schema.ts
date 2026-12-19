import { siteConfig } from '../data/site';

export type JsonLdObject = Record<string, unknown>;

export interface FaqItem {
  question: string;
  answer: string;
}

export interface BreadcrumbItem {
  name: string;
  href: string;
}

/** Returns true when a config value is empty or still contains a [[PLACEHOLDER]] token. */
export function isPlaceholder(value: string | undefined | null): boolean {
  if (!value) return true;
  return value.trim().length === 0 || value.includes('[[');
}

/** Builds the WhatsApp URL when configured, or falls back to /contact/ while a placeholder. */
export function getWhatsAppHref(): { href: string; external: boolean } {
  if (isPlaceholder(siteConfig.whatsappNumber)) {
    return { href: '/contact/', external: false };
  }
  const digits = siteConfig.whatsappNumber.replace(/\D/g, '');
  if (!digits) {
    return { href: '/contact/', external: false };
  }
  const encodedMessage = encodeURIComponent(siteConfig.whatsappDefaultMessage);
  return {
    href: `https://wa.me/${digits}?text=${encodedMessage}`,
    external: true,
  };
}

/** Resolves a site-relative path to an absolute URL using siteConfig.url. */
export function toAbsoluteUrl(pathOrUrl: string): string {
  try {
    return new URL(pathOrUrl, siteConfig.url).toString();
  } catch {
    return siteConfig.url;
  }
}

/** Formats siteConfig.address into a single line string. */
export function formatAddress(): string {
  const { street, city, state, pincode } = siteConfig.address;
  const cityState = [city, state].filter(Boolean).join(', ');
  const tail = [cityState, pincode].filter(Boolean).join(' ');
  return [street, tail].filter(Boolean).join(', ');
}

/** Generates Organization JSON-LD omitting any field whose value still contains "[[". */
export function organizationSchema(localBusiness = false): JsonLdObject {
  const schema: JsonLdObject = {
    '@context': 'https://schema.org',
    '@type': localBusiness ? ['Organization', 'LocalBusiness'] : 'Organization',
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.descriptor,
  };

  if (!isPlaceholder(siteConfig.companyLegalName)) {
    schema.legalName = siteConfig.companyLegalName;
  }

  if (!isPlaceholder(siteConfig.phone)) {
    schema.telephone = siteConfig.phone;
  }

  if (!isPlaceholder(siteConfig.email)) {
    schema.email = siteConfig.email;
  }

  if (!isPlaceholder(siteConfig.gstNumber)) {
    schema.taxID = siteConfig.gstNumber;
  }

  if (!isPlaceholder(siteConfig.serviceArea)) {
    schema.areaServed = siteConfig.serviceArea;
  }

  const addressObj: Record<string, string> = {};
  if (!isPlaceholder(siteConfig.address.street)) {
    addressObj.streetAddress = siteConfig.address.street;
  }
  if (!isPlaceholder(siteConfig.address.city)) {
    addressObj.addressLocality = siteConfig.address.city;
  }
  if (!isPlaceholder(siteConfig.address.state)) {
    addressObj.addressRegion = siteConfig.address.state;
  }
  if (!isPlaceholder(siteConfig.address.pincode)) {
    addressObj.postalCode = siteConfig.address.pincode;
  }
  if (Object.keys(addressObj).length > 0) {
    schema.address = {
      '@type': 'PostalAddress',
      ...addressObj,
    };
  }

  const sameAs = Object.values(siteConfig.social).filter((url) => !isPlaceholder(url));
  if (sameAs.length > 0) {
    schema.sameAs = sameAs;
  }

  if (!isPlaceholder(siteConfig.phone) || !isPlaceholder(siteConfig.email)) {
    const contactPoint: Record<string, string> = {
      '@type': 'ContactPoint',
      contactType: 'sales',
    };
    if (!isPlaceholder(siteConfig.phone)) {
      contactPoint.telephone = siteConfig.phone;
    }
    if (!isPlaceholder(siteConfig.email)) {
      contactPoint.email = siteConfig.email;
    }
    schema.contactPoint = contactPoint;
  }

  return schema;
}

/** Generates Service JSON-LD for service pages. */
export function serviceSchema(name: string, description: string, url: string): JsonLdObject {
  const schema: JsonLdObject = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    url: toAbsoluteUrl(url),
    provider: {
      '@type': 'Organization',
      name: siteConfig.name,
      url: siteConfig.url,
    },
  };

  if (!isPlaceholder(siteConfig.serviceArea)) {
    schema.areaServed = siteConfig.serviceArea;
  }

  return schema;
}

/** Generates FAQPage JSON-LD from question/answer pairs. */
export function faqSchema(items: FaqItem[]): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

/** Generates BreadcrumbList JSON-LD from breadcrumb items. */
export function breadcrumbSchema(items: BreadcrumbItem[]): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: toAbsoluteUrl(item.href),
    })),
  };
}
