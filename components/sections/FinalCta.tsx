import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { IconArrow } from '@/components/ui/Icons';

export function FinalCta() {
  return (
    <section
      className="bg-navy-950 text-white py-24 md:py-40"
      aria-labelledby="cta-title"
    >
      <Container>
        <div className="text-center max-w-[640px] mx-auto">
          <div className="mx-auto h-px w-20 bg-gold-600" aria-hidden />

          <h2
            id="cta-title"
            className="mt-10 font-serif text-3xl sm:text-4xl md:text-5xl leading-tight"
          >
            Have a matter? Speak to Mwita.
          </h2>

          <p className="mt-5 text-base text-slate-300">
            Free 20-minute consultation.
          </p>

          <div className="mt-12">
            <Button
              href="/book"
              variant="primary"
              size="lg"
              className="h-14 px-10 text-base"
            >
              Book a Consultation <IconArrow width={18} height={18} />
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
