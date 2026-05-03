import { site } from '@/lib/site';

export function JsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'LegalService',
    name: site.name,
    url: site.url,
    telephone: site.phone,
    email: site.email,
    foundingDate: String(site.founded),
    founder: { '@type': 'Person', name: 'Mwita' },
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      addressCountry: site.address.countryCode,
    },
    areaServed: ['Kericho', 'Kericho County', 'Rift Valley', 'Kenya'],
    knowsAbout: [
      'Conveyancing & Real Estate',
      'Corporate & Commercial Law',
      'Family & Succession',
      'Litigation & Dispute Resolution',
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
