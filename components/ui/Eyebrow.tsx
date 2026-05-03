import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

export function Eyebrow({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        'text-xs font-bold uppercase tracking-[0.16em] text-slate-500',
        className,
      )}
    >
      {children}
    </p>
  );
}
