import Image from 'next/image';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { IconArrow } from '@/components/ui/Icons';
import { site } from '@/lib/site';

const stats = [
  { value: '200+', label: 'Matters resolved' },
  { value: '40+', label: 'Land transfers' },
  { value: '~24h', label: 'Avg. response' },
];

const differentiators = [
  {
    title: '24-Hour Response',
    body: 'Senior advocate replies within one business day.',
  },
  {
    title: 'Transparent Fees',
    body: 'Fixed pricing on land, contracts, and registrations.',
  },
  {
    title: 'Court-Tested',
    body: 'High Court Kericho · Court of Appeal.',
  },
];

export function AboutPreview() {
  return (
    <section
      className="bg-white py-24 md:py-32"
      aria-labelledby="about-title"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/5] w-full">
              <div
                className="absolute -left-6 top-0 bottom-0 w-px bg-navy-950 hidden md:block"
                aria-hidden
              />
              <Image
                src="/images/chambers.svg"
                alt={`The chambers of ${site.name} in Kericho`}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover rounded-sm grayscale bg-slate-200"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <h2
              id="about-title"
              className="font-serif text-3xl md:text-[40px] leading-tight text-navy-950 max-w-[18ch]"
            >
              A Kericho firm, built on integrity. Since {site.founded}.
            </h2>

            <p className="mt-6 text-[17px] text-slate-700 leading-relaxed max-w-[52ch]">
              Founded by Mwita and based in the heart of Kericho, we serve individuals,
              farmers, businesses, and institutions across Kericho County and the Rift
              Valley — with the rigour of a city firm and the accessibility of a local one.
            </p>

            <dl className="mt-10 grid grid-cols-3 gap-6 max-w-[480px]">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-serif text-[32px] md:text-4xl text-navy-950 tabular-nums">
                    {s.value}
                  </dd>
                  <p className="mt-2 text-[11px] uppercase tracking-[0.16em] text-slate-500">
                    {s.label}
                  </p>
                </div>
              ))}
            </dl>

            <div className="mt-10 h-px w-20 bg-navy-900/40" aria-hidden />

            <ul role="list" className="mt-8 divide-y divide-line">
              {differentiators.map((d) => (
                <li key={d.title} className="py-5">
                  <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-navy-900">
                    {d.title}
                  </h3>
                  <p className="mt-2 text-[15px] text-slate-600">{d.body}</p>
                </li>
              ))}
            </ul>

            <Link
              href="/about"
              className="mt-10 inline-flex items-center gap-1 text-sm font-bold text-navy-950 hover:text-navy-900 transition-colors"
            >
              Meet the firm <IconArrow width={14} height={14} />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
