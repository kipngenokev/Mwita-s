import Image from 'next/image';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { IconArrow } from '@/components/ui/Icons';

type Article = {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  image: string;
};

const articles: Article[] = [
  {
    slug: 'transferring-land-kericho-county-2026',
    title: 'Transferring land in Kericho County: a 2026 guide.',
    category: 'Land',
    readTime: '6 min read',
    image: '/images/insight-land.svg',
  },
  {
    slug: 'writing-a-will-kenya',
    title: 'Writing a will that holds up in court — a Kenyan guide.',
    category: 'Family',
    readTime: '4 min read',
    image: '/images/insight-family.jpg',
  },
];

export function BlogPreview() {
  return (
    <section
      className="bg-white py-24 md:py-32"
      aria-labelledby="insights-title"
    >
      <Container>
        <h2
          id="insights-title"
          className="font-serif text-3xl md:text-4xl text-navy-950"
        >
          Recent insights.
        </h2>

        <ul
          role="list"
          className="mt-12 md:mt-16 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12"
        >
          {articles.map((a) => (
            <li key={a.slug}>
              <Link href={`/insights/${a.slug}`} className="group block">
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-md bg-slate-100">
                  <Image
                    src={a.image}
                    alt=""
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="mt-6 flex items-center gap-3">
                  <span className="px-2.5 py-1 rounded-full bg-slate-100 text-[11px] font-bold uppercase tracking-[0.12em] text-navy-900">
                    {a.category}
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.12em] text-slate-500">
                    {a.readTime}
                  </span>
                </div>
                <h3 className="mt-4 font-serif text-2xl text-navy-950 leading-snug line-clamp-2 group-hover:text-navy-900 transition-colors">
                  {a.title}
                </h3>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-12 flex justify-end">
          <Link
            href="/insights"
            className="inline-flex items-center gap-1 text-sm font-bold text-gold-600 hover:text-gold-700 transition-colors"
          >
            All insights <IconArrow width={14} height={14} />
          </Link>
        </div>
      </Container>
    </section>
  );
}
