import Link from 'next/link';
import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/cn';

type Variant = 'primary' | 'ghost' | 'tertiary';
type Size = 'sm' | 'md' | 'lg';

const base =
  'inline-flex items-center justify-center gap-2 font-bold tracking-[0.02em] rounded-md transition-colors duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed';

const variants: Record<Variant, string> = {
  primary:
    'bg-gold-600 text-white hover:bg-gold-700 shadow-[0_8px_16px_rgba(180,83,9,0.18)] hover:shadow-[0_8px_20px_rgba(180,83,9,0.28)]',
  ghost:
    'bg-transparent text-navy-950 border border-navy-900/30 hover:bg-navy-950 hover:text-white hover:border-navy-950',
  tertiary:
    'text-gold-600 hover:text-gold-700 underline-offset-4 hover:underline px-0',
};

const sizes: Record<Size, string> = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-6 text-sm',
  lg: 'h-[52px] px-8 text-base',
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
};

type AsLink = CommonProps & { href: string } & Omit<ComponentProps<typeof Link>, 'href' | 'className' | 'children'>;
type AsButton = CommonProps & { href?: undefined } & Omit<ComponentProps<'button'>, 'children' | 'className'>;

export function Button(props: AsLink | AsButton) {
  const { variant = 'primary', size = 'md', children, className } = props;
  const cls = cn(base, variants[variant], sizes[size], className);

  if ('href' in props && props.href) {
    const { href, variant: _v, size: _s, children: _c, className: _cn, ...rest } = props;
    return (
      <Link href={href} className={cls} {...rest}>
        {children}
      </Link>
    );
  }

  const { variant: _v, size: _s, children: _c, className: _cn, ...rest } = props as AsButton;
  return (
    <button className={cls} {...rest}>
      {children}
    </button>
  );
}
