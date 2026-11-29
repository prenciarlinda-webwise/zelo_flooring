import { SITE } from '@/lib/areas';

export type TrustLogo = {
  src?: string;
  // Intrinsic pixel dimensions of `src`, so the browser can reserve the right box before
  // the image loads instead of shifting layout. Display size is still controlled by CSS.
  width?: number;
  height?: number;
  alt: string;
  href?: string;
  label?: string;
  subLabel?: string;
  kind?: 'bbb' | 'rating';
  bbbRating?: string;
  ratingValue?: number;
  ratingCount?: number;
};

// Review and accreditation badges shown in the rolling ribbon under every page hero.
export const TRUST_LOGOS: TrustLogo[] = [
  {
    kind: 'bbb',
    alt: `BBB Accredited Business with ${SITE.bbb.rating} rating`,
    href: SITE.bbb.profileUrl,
    bbbRating: SITE.bbb.rating,
    label: 'BBB Accredited',
    subLabel: `${SITE.bbb.rating} Rating`,
  },
  {
    src: '/img/thumbtack-logo.png',
    width: 200,
    height: 111,
    alt: 'Verified Zelo Flooring profile on Thumbtack',
    href: SITE.thumbtackUrl,
    label: 'Thumbtack Verified',
    subLabel: 'Read customer reviews',
  },
  {
    src: '/img/yelp-logo.png',
    width: 200,
    height: 81,
    alt: 'Verified Zelo Flooring profile on Yelp',
    href: SITE.yelpUrl,
    label: 'Yelp Verified',
    subLabel: 'Read customer reviews',
  },
  {
    kind: 'rating',
    alt: `${SITE.rating.value} stars from ${SITE.rating.count} Thumbtack reviews`,
    href: SITE.thumbtackUrl,
    ratingValue: SITE.rating.value,
    label: `${SITE.rating.value.toFixed(1)} (${SITE.rating.count} reviews)`,
    subLabel: 'on Thumbtack',
  },
  {
    src: '/img/top-pro-thumbtack.png',
    width: 200,
    height: 200,
    alt: 'Thumbtack Top Pro - quality floors, honest service',
    href: SITE.thumbtackUrl,
    label: 'Thumbtack Top Pro',
    subLabel: 'Quality floors, honest service',
  },
];
