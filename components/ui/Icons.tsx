import type { SVGProps, ReactNode } from 'react';

function Svg({ children, ...rest }: SVGProps<SVGSVGElement> & { children: ReactNode }) {
  return (
    <svg
      width={24}
      height={24}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      {...rest}
    >
      {children}
    </svg>
  );
}

export const IconLand = (p: SVGProps<SVGSVGElement>) => (
  <Svg {...p}>
    <path d="M3 11l9-8 9 8" />
    <path d="M5 9.5V21h14V9.5" />
    <path d="M9 21v-6h6v6" />
  </Svg>
);

export const IconBusiness = (p: SVGProps<SVGSVGElement>) => (
  <Svg {...p}>
    <rect x="3" y="7" width="18" height="13" rx="2" />
    <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" />
    <path d="M3 13h18" />
  </Svg>
);

export const IconFamily = (p: SVGProps<SVGSVGElement>) => (
  <Svg {...p}>
    <circle cx="9" cy="8" r="3" />
    <circle cx="17" cy="9" r="2.5" />
    <path d="M3 20c0-3 2.7-5 6-5s6 2 6 5" />
    <path d="M14.5 20c.3-2 2-3.5 4-3.5s2.5 1 2.5 3.5" />
  </Svg>
);

export const IconLitigation = (p: SVGProps<SVGSVGElement>) => (
  <Svg {...p}>
    <path d="M12 3v18" />
    <path d="M5 21h14" />
    <path d="M6 8h12" />
    <path d="M3 13l3-5 3 5a3 3 0 0 1-6 0z" />
    <path d="M15 13l3-5 3 5a3 3 0 0 1-6 0z" />
  </Svg>
);

export const IconArrow = (p: SVGProps<SVGSVGElement>) => (
  <Svg {...p}>
    <path d="M5 12h14" />
    <path d="M13 6l6 6-6 6" />
  </Svg>
);

export const IconPhone = (p: SVGProps<SVGSVGElement>) => (
  <Svg {...p}>
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
  </Svg>
);

export const IconWhatsapp = (p: SVGProps<SVGSVGElement>) => (
  <Svg {...p}>
    <path d="M3 21l1.5-5A8.5 8.5 0 1 1 8 19.5L3 21z" />
    <path d="M9 9c.3 1.5 1.5 2.7 3 3l1-1 2 1v1.5c0 .5-.5 1-1 1A6 6 0 0 1 8 8.5C8 8 8.5 7.5 9 7.5h1.5L11 9.5L10 10" />
  </Svg>
);

export const IconMenu = (p: SVGProps<SVGSVGElement>) => (
  <Svg {...p}>
    <path d="M4 6h16" />
    <path d="M4 12h16" />
    <path d="M4 18h16" />
  </Svg>
);

export const IconClose = (p: SVGProps<SVGSVGElement>) => (
  <Svg {...p}>
    <path d="M6 6l12 12" />
    <path d="M18 6L6 18" />
  </Svg>
);
