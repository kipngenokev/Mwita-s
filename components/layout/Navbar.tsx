'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { IconArrow, IconClose, IconMenu } from '@/components/ui/Icons';
import { navLinks, site } from '@/lib/site';

export function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-line">
      <Container>
        <div className="flex h-16 items-center justify-between">
          <Link
            href="/"
            className="font-serif text-xl text-navy-950 tracking-tight"
            aria-label={`${site.name} home`}
          >
            {site.shortName}
          </Link>

          <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-sm text-slate-700 hover:text-navy-950 transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:block">
            <Button href="/book" variant="primary" size="md">
              Book Consultation <IconArrow width={16} height={16} />
            </Button>
          </div>

          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="md:hidden inline-flex h-11 w-11 items-center justify-center text-navy-950 cursor-pointer"
          >
            {open ? <IconClose /> : <IconMenu />}
          </button>
        </div>
      </Container>

      {open && (
        <div id="mobile-menu" className="md:hidden border-t border-line bg-white">
          <Container>
            <nav aria-label="Mobile" className="flex flex-col py-4">
              {navLinks.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="py-3 text-base text-navy-950"
                >
                  {l.label}
                </Link>
              ))}
              <Button href="/book" variant="primary" size="lg" className="mt-4 w-full">
                Book Consultation <IconArrow width={16} height={16} />
              </Button>
            </nav>
          </Container>
        </div>
      )}
    </header>
  );
}
