import Link from 'next/link';
import type { ComponentType, SVGProps } from 'react';
import { Container } from '@/components/ui/Container';
import {
  IconArrow,
  IconBusiness,
  IconFamily,
  IconLand,
  IconLitigation,
} from '@/components/ui/Icons';

type Area = {
  href: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
  title: string;
  body: string;
};

const areas: Area[] = [
  {
    href: '/practice-areas/conveyancing-real-estate',
    Icon: IconLand,
    title: 'Land & Conveyancing',
    body: 'Buy, sell, transfer with certainty.',
  },
  {
    href: '/practice-areas/corporate-commercial',
    Icon: IconBusiness,
    title: 'Business & Commercial',
    body: 'Form, fund, protect.',
  },
  {
    href: '/practice-areas/family-succession',
    Icon: IconFamily,
    title: 'Family & Succession',
    body: 'Wills, probate, matrimonial.',
  },
  {
    href: '/practice-areas/litigation',
    Icon: IconLitigation,
    title: 'Litigation & Disputes',
    body: 'High Court Kericho.',
  },
];

export function PracticeAreas() {
  return (
    <section
      id="practice"
      className="bg-surface py-24 md:py-32"
      aria-labelledby="practice-title"
    >
      <Container>
        <h2
          id="practice-title"
          className="font-serif text-3xl md:text-4xl text-navy-950 max-w-[18ch]"
        >
          What we handle.
        </h2>

        <ul
          role="list"
          className="mt-12 md:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {areas.map(({ href, Icon, title, body }) => (
            <li key={href}>
              <Link
                href={href}
                className="group flex h-full flex-col rounded-lg border border-line bg-white p-8 transition-[border-color,box-shadow] duration-200 hover:border-navy-900 hover:shadow-[0_8px_24px_rgba(15,23,42,0.06)]"
              >
                <Icon width={28} height={28} className="text-navy-900" />
                <h3 className="mt-6 font-serif text-xl text-navy-950 leading-snug">
                  {title}
                </h3>
                <p className="mt-3 text-[15px] text-slate-600">{body}</p>
                <span className="mt-auto pt-6 inline-flex items-center gap-1 text-sm font-bold text-gold-600 group-hover:text-gold-700 transition-colors">
                  Learn more <IconArrow width={14} height={14} />
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-12 flex justify-end">
          <Link
            href="/practice-areas"
            className="inline-flex items-center gap-1 text-sm font-bold text-navy-950 hover:text-navy-900 transition-colors"
          >
            See all practice areas <IconArrow width={14} height={14} />
          </Link>
        </div>
      </Container>
    </section>
  );
}
