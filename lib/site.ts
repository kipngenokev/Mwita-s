export const site = {
  name: 'Mwita & Co. Advocates',
  shortName: 'Mwita & Co.',
  tagline: 'Counsel you can build on.',
  city: 'Kericho',
  country: 'Kenya',
  founded: 2015,
  phone: '+254 7XX XXX XXX',
  phoneE164: '+2547XXXXXXXX',
  whatsapp: 'https://wa.me/2547XXXXXXXX',
  email: 'hello@mwitaadvocates.co.ke',
  address: {
    street: '[Street Address]',
    city: 'Kericho',
    region: 'Kericho County',
    country: 'Kenya',
    countryCode: 'KE',
  },
  url: 'https://mwitaadvocates.co.ke',
} as const;

export const navLinks = [
  { href: '/practice-areas', label: 'Practice' },
  { href: '/about', label: 'About' },
  { href: '/insights', label: 'Insights' },
  { href: '/contact', label: 'Contact' },
] as const;
