import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { site } from '@/lib/site';

const practiceLinks = [
  { href: '/practice-areas/conveyancing-real-estate', label: 'Land & Conveyancing' },
  { href: '/practice-areas/corporate-commercial', label: 'Business & Commercial' },
  { href: '/practice-areas/family-succession', label: 'Family & Succession' },
  { href: '/practice-areas/litigation', label: 'Litigation & Disputes' },
];

const firmLinks = [
  { href: '/about', label: 'About' },
  { href: '/insights', label: 'Insights' },
  { href: '/contact', label: 'Contact' },
  { href: '/careers', label: 'Careers' },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <Container>
        <div className="pt-24 pb-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
            <div className="md:col-span-5">
              <p className="font-serif text-xl text-navy-950">{site.name}</p>
              <address className="not-italic mt-6 text-sm text-muted leading-7">
                {site.address.street}
                <br />
                {site.address.city}, {site.address.country}
                <br />
                <a href={`tel:${site.phoneE164}`} className="hover:text-navy-950 transition-colors">
                  {site.phone}
                </a>
                <br />
                <a href={`mailto:${site.email}`} className="hover:text-navy-950 transition-colors">
                  {site.email}
                </a>
              </address>
            </div>

            <div className="md:col-span-3">
              <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-navy-950">
                Practice
              </h2>
              <ul className="mt-4 space-y-3">
                {practiceLinks.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-sm text-muted hover:text-navy-950 transition-colors"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3">
              <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-navy-950">Firm</h2>
              <ul className="mt-4 space-y-3">
                {firmLinks.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-sm text-muted hover:text-navy-950 transition-colors"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-1 flex md:justify-end">
              <a
                href="#"
                aria-label="LinkedIn"
                className="text-slate-400 hover:text-navy-950 transition-colors"
              >
                <svg width={24} height={24} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.22 8h4.56v15H.22V8zm7.5 0h4.37v2.05h.06c.61-1.15 2.1-2.36 4.32-2.36 4.62 0 5.47 3.04 5.47 7v8.31h-4.56v-7.37c0-1.76-.03-4.02-2.45-4.02-2.46 0-2.83 1.92-2.83 3.9V23H7.72V8z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-line py-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} {site.name} · LSK Reg #XXXX · ODPC Reg #XXXX
          </p>
          <ul className="flex gap-6 text-xs text-slate-500">
            <li>
              <Link href="/privacy" className="hover:text-navy-950 transition-colors">
                Privacy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-navy-950 transition-colors">
                Terms
              </Link>
            </li>
            <li>
              <Link href="/disclaimer" className="hover:text-navy-950 transition-colors">
                Disclaimer
              </Link>
            </li>
          </ul>
        </div>
      </Container>
    </footer>
  );
}
