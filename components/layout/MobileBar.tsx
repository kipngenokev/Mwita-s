import Link from 'next/link';
import { IconArrow, IconPhone, IconWhatsapp } from '@/components/ui/Icons';
import { site } from '@/lib/site';

export function MobileBar() {
  return (
    <div
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-line"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="grid grid-cols-3 h-14">
        <a
          href={`tel:${site.phoneE164}`}
          className="flex items-center justify-center gap-2 text-sm text-navy-950 border-r border-line"
          aria-label="Call the firm"
        >
          <IconPhone width={18} height={18} /> Call
        </a>
        <a
          href={site.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 text-sm text-navy-950 border-r border-line"
          aria-label="Message on WhatsApp"
        >
          <IconWhatsapp width={18} height={18} /> WhatsApp
        </a>
        <Link
          href="/book"
          className="flex items-center justify-center gap-2 text-sm font-bold text-white bg-gold-600 hover:bg-gold-700 transition-colors"
        >
          Book <IconArrow width={16} height={16} />
        </Link>
      </div>
    </div>
  );
}
