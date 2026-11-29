import Image from 'next/image';
import Link from 'next/link';
import TrustMarquee from './TrustMarquee';
import { SITE } from '@/lib/areas';

type Crumb = { label: string; href?: string };

// Real Zelo job photo used when a page doesn't pass its own.
const DEFAULT_IMAGE = '/img/projects/2025-showcase/room-04.jpg';

// Inner-page hero in the same style as the homepage LeadFormHero: the photo at full colour,
// a brown scrim behind the text only, the gold hairline, and the rolling trust ribbon below.
export default function PageHero({
  title,
  subtitle,
  crumbs,
  includeBreadcrumbSchema = true,
  image = DEFAULT_IMAGE,
  imageAlt = 'Flooring installed by Zelo Flooring in a San Diego home',
  showTrust = true,
}: {
  title: string;
  subtitle?: string;
  crumbs?: Crumb[];
  includeBreadcrumbSchema?: boolean;
  image?: string;
  imageAlt?: string;
  /** rolling review/accreditation ribbon under the hero */
  showTrust?: boolean;
}) {
  const breadcrumbSchema =
    includeBreadcrumbSchema && crumbs && crumbs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: crumbs.map((c, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: c.label,
            ...(c.href ? { item: `${SITE.url}${c.href}` } : {}),
          })),
        }
      : null;

  return (
    <>
      <section className="page-hero">
        {breadcrumbSchema && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
          />
        )}
        <Image
          src={image}
          alt={imageAlt}
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="page-hero-photo"
        />
        <div className="page-hero-overlay" aria-hidden="true" />
        <div className="container page-hero-inner">
          {crumbs && crumbs.length > 0 && (
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              {crumbs.map((c, i) => (
                <span key={i}>
                  {c.href ? <Link href={c.href}>{c.label}</Link> : <span>{c.label}</span>}
                  {i < crumbs.length - 1 && <span>/</span>}
                </span>
              ))}
            </nav>
          )}
          <h1>{title}</h1>
          {subtitle && <p>{subtitle}</p>}
        </div>
      </section>
      {showTrust && <TrustMarquee />}
    </>
  );
}
