import { Container } from '@/components/ui/Container';

const quotes = [
  {
    quote:
      'Mwita & Co. handled our family land transfer end-to-end. Clear, fast, and never patronising.',
    name: 'J. Korir',
    role: 'Tea Farmer · Kericho County',
  },
  {
    quote:
      'The advice we received on our SME restructure was direct and commercial — exactly what we needed.',
    name: 'A. Cheruiyot',
    role: 'Director · Rift Agro Ltd',
  },
];

export function Testimonials() {
  return (
    <section
      className="bg-surface py-24 md:py-32"
      aria-labelledby="testimonials-title"
    >
      <Container>
        <h2 id="testimonials-title" className="sr-only">
          What clients say
        </h2>

        <ul
          role="list"
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24"
        >
          {quotes.map((q) => (
            <li key={q.name} className="text-center lg:text-left">
              <figure>
                <blockquote>
                  <p className="font-serif italic text-2xl md:text-[28px] leading-[1.4] text-navy-950 max-w-[40ch] mx-auto lg:mx-0">
                    {q.quote}
                  </p>
                </blockquote>
                <figcaption className="mt-6 text-sm text-slate-500">
                  <span aria-hidden>— </span>
                  <cite className="not-italic font-bold text-navy-950">{q.name}</cite>
                  , {q.role}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
