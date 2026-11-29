'use client';

import { useEffect, useState } from 'react';
import { TRUST_LOGOS, type TrustLogo } from '@/lib/trust-logos';

// A marquee group has to be wider than the widest screen or the loop shows a gap, so the
// logo list is repeated until each group holds at least this many chips.
const MIN_CHIPS_PER_GROUP = 15;
const SECONDS_PER_CHIP = 4;

function TrustChip({ logo, hidden }: { logo: TrustLogo; hidden: boolean }) {
  const visual =
    logo.kind === 'bbb' ? (
      <span className="lead-hero-trust-visual lead-hero-trust-bbb">
        <span className="lead-hero-trust-bbb-letters">BBB</span>
        <span className="lead-hero-trust-bbb-rating">{logo.bbbRating || 'A+'}</span>
      </span>
    ) : logo.kind === 'rating' ? (
      <span className="lead-hero-trust-visual lead-hero-trust-rating-visual">
        <span className="lead-hero-trust-rating-value">{(logo.ratingValue ?? 5).toFixed(1)}</span>
        <span className="lead-hero-trust-rating-stars" aria-hidden="true">★★★★★</span>
      </span>
    ) : (
      <span className="lead-hero-trust-visual">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logo.src} alt="" width={logo.width || 200} height={logo.height || 111} fetchPriority="low" />
      </span>
    );

  const inner = (
    <>
      {visual}
      {(logo.label || logo.subLabel) && (
        <span className="lead-hero-trust-text">
          {logo.label && <strong>{logo.label}</strong>}
          {logo.subLabel && <span>{logo.subLabel}</span>}
        </span>
      )}
    </>
  );

  return logo.href ? (
    <a
      href={logo.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={logo.alt}
      className="lead-hero-trust-chip"
      tabIndex={hidden ? -1 : undefined}
    >
      {inner}
    </a>
  ) : (
    <span className="lead-hero-trust-chip" aria-label={logo.alt}>
      {inner}
    </span>
  );
}

// Rolling strip of review/accreditation badges directly under a page hero. Same seamless-loop
// mechanics as the partners ribbon (.partners-marquee* in globals.css).
// 2026-11-29: the server HTML carries each badge exactly once. The loop copies are only
// added in the browser after hydration, so crawlers reading the raw HTML see one clean
// trust strip instead of ~30 repeated badges (the old version cloned them server-side).
export default function TrustMarquee({ logos = TRUST_LOGOS }: { logos?: TrustLogo[] }) {
  const [looping, setLooping] = useState(false);
  useEffect(() => setLooping(true), []);
  const repeats = looping ? Math.max(1, Math.ceil(MIN_CHIPS_PER_GROUP / logos.length)) : 1;
  const chips = Array.from({ length: repeats }, () => logos).flat();
  return (
    <div className="trust-marquee">
      <div className="partners-marquee">
        <div
          className="partners-marquee-track"
          style={looping ? { animationDuration: `${chips.length * SECONDS_PER_CHIP}s` } : { animation: 'none' }}
        >
          {(looping ? [0, 1] : [0]).map((group) => (
            <ul key={group} className="partners-marquee-group" aria-hidden={group === 1 ? true : undefined}>
              {chips.map((logo, i) => {
                // Only the first pass over the logos is announced and focusable; every
                // repeat after it exists purely to fill the loop.
                const hidden = group === 1 || i >= logos.length;
                return (
                  <li key={i} className="partners-marquee-item" aria-hidden={hidden && group === 0 ? true : undefined}>
                    <TrustChip logo={logo} hidden={hidden} />
                  </li>
                );
              })}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}
