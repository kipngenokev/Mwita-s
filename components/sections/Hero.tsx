import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { IconArrow, IconPhone } from '@/components/ui/Icons';
import { site } from '@/lib/site';

export function Hero() {
  return (
    <section
      className="relative bg-surface overflow-hidden"
      aria-labelledby="hero-title"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center py-20 md:py-28 lg:py-32">
          <div className="lg:col-span-7 order-2 lg:order-1">
            <Eyebrow>EST. {site.founded} · KERICHO</Eyebrow>

            <h1
              id="hero-title"
              className="mt-8 font-serif text-[44px] sm:text-5xl lg:text-[64px] leading-[1.05] tracking-tightest text-navy-950 max-w-[12ch]"
            >
              Counsel you can build on.
            </h1>

            <p className="mt-6 text-lg text-slate-700 leading-relaxed max-w-[480px]">
              {site.name} — Kericho's law firm for land, business, family, and disputes.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Button href="/book" variant="primary" size="lg">
                Book a Consultation <IconArrow width={18} height={18} />
              </Button>
              <a
                href={`tel:${site.phoneE164}`}
                className="inline-flex items-center gap-2 text-navy-950 font-bold tracking-[0.02em] hover:text-navy-900 transition-colors"
              >
                <IconPhone width={18} height={18} /> {site.phone}
              </a>
            </div>

            <p className="mt-6 text-sm text-slate-500">
              Reply within 24 hours · Confidential
            </p>
          </div>

          <div className="lg:col-span-5 order-1 lg:order-2">
            <div className="relative aspect-[4/5] w-full max-w-[460px] mx-auto">
              <Image
                src="/images/hero-portrait.svg"
                alt={`Lead partner Mwita at ${site.name}, Kericho`}
                fill
                priority
                fetchPriority="high"
                sizes="(max-width: 1024px) 80vw, 40vw"
                className="object-cover rounded-sm bg-slate-200"
              />
              <div
                className="absolute -bottom-3 left-0 h-[2px] w-20 bg-gold-600"
                aria-hidden
              />
            </div>
          </div>
        </div>
      </Container>

      <div
        aria-hidden
        className="pointer-events-none absolute right-0 bottom-0 hidden lg:block w-[320px] h-[320px] opacity-[0.04]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 70% 70%, #1E3A8A 0%, transparent 60%)',
        }}
      />
    </section>
  );
}
