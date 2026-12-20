import { BUSINESS_INFO } from '../data/businessInfo';

/**
 * Builds canonical Schema.org JSON-LD structured data per page
 * preserving HVACBusiness / LocalBusiness SEO signals.
 */
export function buildLocalBusinessObject() {
  return {
    '@type': ['HVACBusiness', 'LocalBusiness'],
    name: BUSINESS_INFO.name,
    slogan: BUSINESS_INFO.taglineEn,
    foundingDate: String(BUSINESS_INFO.established),
    image: `${BUSINESS_INFO.siteUrl}${BUSINESS_INFO.logoPath}`,
    telephone: `+${BUSINESS_INFO.whatsappDigits}`,
    url: BUSINESS_INFO.siteUrl,
    priceRange: '₹₹',
    address: {
      '@type': 'PostalAddress',
      streetAddress: BUSINESS_INFO.address.street,
      addressLocality: BUSINESS_INFO.address.city,
      addressRegion: BUSINESS_INFO.address.state,
      postalCode: BUSINESS_INFO.address.postalCode,
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: BUSINESS_INFO.geo.latitude,
      longitude: BUSINESS_INFO.geo.longitude,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: BUSINESS_INFO.hours.opens,
        closes: BUSINESS_INFO.hours.closes,
      },
    ],
    areaServed: BUSINESS_INFO.serviceAreas.slice(0, 6).map((area) => ({
      '@type': 'AdministrativeArea',
      name: area,
    })),
  };
}

export function buildPageSchema({ pageType = 'HVACBusiness', serviceType = '', description = '', canonicalPath = '/' }) {
  const baseBusiness = buildLocalBusinessObject();

  if (pageType === 'Home') {
    return {
      '@context': 'https://schema.org',
      ...baseBusiness,
      makesOffer: [
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'AC Repair in Padrauna' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'AC Service in Padrauna' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Refrigerator Repair in Padrauna' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Washing Machine Repair in Kushinagar' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Microwave Oven Repair in Padrauna' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Commercial Deep Freezer Repair' } },
        { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Genuine HVAC Spare Parts' } },
      ],
    };
  }

  if (pageType === 'AboutPage' || pageType === 'ContactPage') {
    return {
      '@context': 'https://schema.org',
      '@type': pageType,
      url: `${BUSINESS_INFO.siteUrl}${canonicalPath}`,
      mainEntity: baseBusiness,
    };
  }

  if (pageType === 'AutoPartsStore') {
    return {
      '@context': 'https://schema.org',
      '@type': 'AutoPartsStore',
      name: `${BUSINESS_INFO.name} - Parts Counter`,
      foundingDate: String(BUSINESS_INFO.established),
      telephone: `+${BUSINESS_INFO.whatsappDigits}`,
      address: baseBusiness.address,
      description,
    };
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType,
    provider: baseBusiness,
    areaServed: {
      '@type': 'AdministrativeArea',
      name: 'Padrauna, Kushinagar',
    },
    description,
  };
}
