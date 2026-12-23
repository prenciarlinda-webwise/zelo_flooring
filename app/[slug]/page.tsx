import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import LeadFormHero from '@/components/LeadFormHero';
import ServiceBreakdown from '@/components/ServiceBreakdown';
import ServiceReviews from '@/components/ServiceReviews';
import CouponsBlock from '@/components/CouponsBlock';
import FaqList from '@/components/FaqList';
import FinalCTA from '@/components/FinalCTA';
import LocationPage from '@/components/LocationPage';
import LinkifyPhone from '@/components/LinkifyPhone';
import ServicePhotoStrip from '@/components/ServicePhotoStrip';
import ServiceAnchorGrid from '@/components/ServiceAnchorGrid';
import { CheckIcon, PinIcon } from '@/components/Icons';
import { SERVICES, getService } from '@/lib/services';
import { LOCATIONS, getLocation, MAIN_LOCATION } from '@/lib/locations';
import { getServiceLocalData } from '@/lib/service-local-data';
import { SERVICE_OFFERS } from '@/lib/pricing';
import { CarpetCostSection, CarpetDetailSections } from '@/components/CarpetPageSections';
import { VinylCostSection, VinylDetailSections } from '@/components/VinylPageSections';
import { SITE, SERVICE_AREAS } from '@/lib/areas';

type Params = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return [
    ...SERVICES.map((s) => ({ slug: s.slug })),
    ...LOCATIONS.map((l) => ({ slug: l.slug })),
  ];
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;

  const service = getService(slug);
  if (service) {
    return {
      // Carpet and vinyl drop the phone from their titles (agency package 2026-11-29, same as the homepage),
      // which keeps it under 60 characters; the other services keep the phone for now.
      title: {
        absolute:
          ['carpet-flooring-san-diego', 'vinyl-flooring-san-diego'].includes(service.slug)
            ? `${service.metaTitle} - ${SITE.name}`
            : `${service.metaTitle} - ${SITE.phone.replace('+1 ', '')} - ${SITE.name}`,
      },
      description: service.metaDescription,
      alternates: { canonical: `${SITE.url}/${service.slug}` },
      openGraph: {
        title: service.metaTitle,
        description: service.metaDescription,
        url: `${SITE.url}/${service.slug}`,
        type: 'website',
      },
    };
  }

  const location = getLocation(slug);
  if (location) {
    return {
      title: { absolute: `${location.metaTitle} - ${SITE.phone.replace('+1 ', '')} - ${SITE.name}` },
      description: location.metaDescription,
      alternates: { canonical: `${SITE.url}/${location.slug}` },
      openGraph: {
        title: location.metaTitle,
        description: location.metaDescription,
        url: `${SITE.url}/${location.slug}`,
        type: 'website',
      },
    };
  }

  return {};
}

export default async function DynamicPage({ params }: Params) {
  const { slug } = await params;

  // Location combo page (e.g. /flooring-san-diego, /flooring-del-mar)
  const location = getLocation(slug);
  if (location) {
    return renderLocationPage(location);
  }

  // Service combo page (e.g. /hardwood-flooring-san-diego)
  const service = getService(slug);
  if (service) {
    return renderServicePage(service);
  }

  notFound();
}

function renderLocationPage(location: ReturnType<typeof getLocation>) {
  if (!location) return null;

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
      { '@type': 'ListItem', position: 2, name: 'Service Areas', item: `${SITE.url}/service-areas` },
      { '@type': 'ListItem', position: 3, name: `${location.city}, ${location.state}`, item: `${SITE.url}/${location.slug}` },
    ],
  };

  // Service schema with provider @id ref to the LocalBusiness on the home page
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${SITE.url}/${location.slug}/#service`,
    name: `Flooring installation in ${location.city}, ${location.state}`,
    description: location.heroValueProp,
    url: `${SITE.url}/${location.slug}`,
    image: `${SITE.url}${location.heroImage}`,
    provider: { '@id': `${SITE.url}/#business` },
    areaServed: {
      '@type': 'City',
      name: location.city,
      containedInPlace: { '@type': 'AdministrativeArea', name: location.county },
    },
    serviceType: 'Flooring Installation',
    category: 'Flooring Installation',
    // 2026-09-11: aggregateRating was here directly on the Service node. Google's URL
    // Inspection flagged it as a critical error ("Invalid object type for field
    // <parent_node>") because Service isn't one of the types Google supports for review
    // snippet rich results (LocalBusiness, Organization, Product, a few CreativeWork
    // types). The same rating is already valid structured data via `provider`'s @id
    // reference to the LocalBusiness node (#business), which carries its own
    // aggregateRating and validates clean. Removed here rather than duplicated invalidly.
  };

  // FAQPage schema mirrors visible FAQ
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: location.faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  // Speakable for AEO answer blocks
  const speakableSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${SITE.url}/${location.slug}/#webpage`,
    dateModified: location.lastUpdated,
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['.aeo-answer-text', '.aeo-keyfacts', '.faq-list .faq-q', '.faq-list .faq-body'],
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema) }} />
      <LocationPage location={location} />
    </>
  );
}

function renderServicePage(service: ReturnType<typeof getService>) {
  if (!service) return null;

  const local = getServiceLocalData(service.slug);
  const isCarpet = service.slug === 'carpet-flooring-san-diego';
  const isVinyl = service.slug === 'vinyl-flooring-san-diego';
  const offers = SERVICE_OFFERS[service.slug] ?? null;

  // H1 should carry the "{service} installation {city}" keyword. Most service
  // names end in "Flooring"; "Carpet Installation" already contains the word.
  const serviceH1 =
    service.h1 ??
    (/install/i.test(service.name)
      ? `${service.name} in ${SITE.city}, ${SITE.region}`
      : `${service.name} Installation in ${SITE.city}, ${SITE.region}`);

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
      { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE.url}/services` },
      { '@type': 'ListItem', position: 3, name: `${service.name} in ${SITE.city}, ${SITE.region}`, item: `${SITE.url}/${service.slug}` },
    ],
  };

  // Service schema with provider @id ref to the LocalBusiness on the home page
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${SITE.url}/${service.slug}/#service`,
    name: `${service.name} in ${SITE.city}, ${SITE.region}`,
    description: service.heroValueProp,
    url: `${SITE.url}/${service.slug}`,
    image: `${SITE.url}${service.image}`,
    provider: { '@id': `${SITE.url}/#business` },
    areaServed: SERVICE_AREAS.map((area) => ({
      '@type': 'City',
      name: area.name,
      '@id': area.wikipediaUrl,
    })),
    serviceType: service.shortName + ' Flooring Installation',
    category: `${service.shortName} Flooring`,
    ...(offers && {
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: `${SITE.city} ${service.shortName} Installation Prices`,
        itemListElement: offers
          .filter((o) => o.min !== null)
          .map((o) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: o.schemaName },
            priceSpecification: {
              '@type': 'UnitPriceSpecification',
              priceCurrency: 'USD',
              minPrice: o.min,
              maxPrice: o.max,
              unitText: o.unit === 'step' ? 'per stair step, labor plus material' : 'square foot installed',
            },
          })),
      },
    }),
    // 2026-09-11: aggregateRating and review were here directly on the Service node.
    // Same fix as renderLocationPage above — Google's URL Inspection flags aggregateRating
    // as a critical "Invalid object type for field <parent_node>" error on Service (not a
    // type Google supports for review snippets), and review markup carries the same type
    // restriction. Removed both rather than ship known-invalid structured data on all 8
    // service pages. The rating is still valid via `provider`'s @id reference to the
    // LocalBusiness node, which carries its own aggregateRating and validates clean; the
    // reviews themselves are unchanged in the visible page content, only the duplicate
    // invalid Review markup on this node is gone.
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: service.faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  const speakableSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${SITE.url}/${service.slug}/#webpage`,
    dateModified: service.lastUpdated,
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['.aeo-answer-text', '.aeo-keyfacts', '.faq-list .faq-q', '.faq-list .faq-body'],
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema) }} />

      <LeadFormHero
        h1={serviceH1}
        valueProp={service.heroValueProp}
        trustBullets={service.trustBullets}
        image={service.image}
        imageAlt={`${service.name} installed across San Diego homes by Zelo Flooring`}
        defaultProjectType={service.shortName}
      />

      {isCarpet && <CarpetCostSection />}
      {isVinyl && <VinylCostSection />}

      {/* 2026-09-13 reorg: sub-services breakdown and the local trust/map block now lead,
          right after the hero, mirroring the same "what we offer, then where we are" order
          just applied to the location pages (see LocationPage.tsx and the project notes). Everything
          else keeps its prior relative order below. */}
      <ServiceBreakdown
        eyebrow={`${service.shortName} Services`}
        heading={local?.headers.subServicesH2 || `${service.shortName} Services We Offer`}
        subheading={`Each ${service.shortName.toLowerCase()} install we do, broken down. Tap any service to request a quote.`}
        items={service.subServices}
        blogLink={service.blogSlug ? { href: `/blog/${service.blogSlug}`, label: `${service.shortName} pricing and buying guide` } : undefined}
      />

      {isCarpet && <CarpetDetailSections />}
      {isVinyl && <VinylDetailSections />}

      {/* TRUST + EMBEDDED MAP */}
      <section className="section section-cream">
        <div className="container">
          <div className="trust-local-block">
            <div className="trust-local-text">
              <h3>{local?.headers.trustH3}</h3>
              {local && local.localTrustParagraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              <p>
                Phone: <a href={`tel:${SITE.phoneRaw}`}>{SITE.phone}</a>
              </p>
              <p className="trust-local-address">
                {SITE.address}
              </p>
            </div>
            <div className="trust-local-map">
              <iframe
                title={`Zelo Flooring office location, ${SITE.city}, ${SITE.region}`}
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d429158.4382376207!2d-117.43896549701864!3d32.82405591700714!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4579afeb4521caf3%3A0x8ce37c4ae7b6778f!2sZelo%20Flooring!5e0!3m2!1sen!2s!4v1783763905235!5m2!1sen!2s"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

      {local && (
        <section className="section section-cream">
          <div className="container">
            <div className="aeo-block">
              <p className="aeo-answer-text"><LinkifyPhone text={local.aeoCostAnswer} /></p>

              <ul className="aeo-keyfacts">
                <li><CheckIcon size={14} /><span>Serving {SITE.city}, {SITE.region} and {MAIN_LOCATION.county}</span></li>
                <li><CheckIcon size={14} /><span>CSLB licensed, {SITE.licenseDetails.classification} #{SITE.license}</span></li>
                <li><CheckIcon size={14} /><span>Free in-home estimates, samples brought to you</span></li>
                <li><CheckIcon size={14} /><span>{SITE.ownerExperienceYears}+ years of journeyman flooring experience</span></li>
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* CITY CONTEXT + PHOTOS */}
      {local && (
        <section className="section">
          <div className="container">
            {/* 2026-09-02/03: this used to be a 50/50 text+image row (read as "2/3 text,
                1/3 image"), then a separate real-photo grid below that left dead cells
                on uneven counts (client: "text on 2/3... 1 image in 1/3 and 2 other
                images down in 2/3... in all the service types"). Tried a side-by-side
                photo collage next; client's next message clarified: images belong below
                the text (not side-by-side), just not as a grid — "It can be a slide.
                when there are 4 images, 3 are up, one below, and then we have 2 empty
                spaces". ServicePhotoStrip now renders as a horizontal slider (same
                mechanics as the homepage blog-guides-slider), so any photo count just
                scrolls — nothing to leave empty. */}
            <div className="alt-text" style={{ maxWidth: '75ch', margin: '0 auto' }}>
              <h2>{local.headers.cityContextH2}</h2>
              {local.cityContext.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              <p>
                For an overview of our full San Diego flooring service, see our <Link href="/flooring-san-diego">flooring in San Diego</Link> page. Verify our license at any time on the{' '}
                <a href="https://www.cslb.ca.gov/onlineservices/CheckLicenseII/CheckLicense.aspx" target="_blank" rel="noopener noreferrer">California Contractors State License Board</a>.
              </p>
            </div>

            <ServicePhotoStrip
              photos={[
                { src: service.secondaryImage, alt: `${service.name} installed by Zelo Flooring in San Diego` },
                ...(service.realPhotos || []),
              ]}
            />

            <div className="local-nuances" style={{ marginTop: 32 }}>
              <h3>{local.headers.considerationsH3}</h3>
              <ul>
                {local.localNuances.map((n) => (
                  <li key={n}>
                    <CheckIcon size={16} />
                    <span>{n}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {local && (
        <section className="section section-cream">
          <div className="container">
            <div className="aeo-block">
              <h2>{local.aeoSecondaryQuestion.q}</h2>
              <p className="aeo-answer-text"><LinkifyPhone text={local.aeoSecondaryQuestion.a} /></p>
            </div>
          </div>
        </section>
      )}

      <CouponsBlock
        eyebrow="Current Offers"
        heading="Zelo Flooring Specials"
        subheading="Tap any offer to claim it. We will follow up within 1 business day."
      />

      <section className="section">
        <div className="container">
          <div className="section-header center">
            <h2>{local?.headers.faqH2 || `San Diego ${service.shortName} FAQs Answered`}</h2>
            <p>Common questions San Diego homeowners ask about {service.shortName.toLowerCase()} installation.</p>
          </div>
          <FaqList items={service.faqs} includeSchema={false} />
        </div>
      </section>

      <ServiceReviews
        eyebrow="Customer Reviews"
        heading={local?.headers.reviewsH2 || `Reviews From San Diego ${service.shortName} Customers`}
        reviews={service.reviews}
        layout={service.reviewsLayout}
      />

      {/* OTHER FLOORING SERVICES (photo tiles, same style as the homepage services grid) */}
      <ServiceAnchorGrid
        heading="Other Flooring We Install In San Diego"
        subheading="Eight flooring categories, all installed by the same Zelo team. Tap any service for details, brands, and project guidance."
        items={SERVICES.filter((s) => s.slug !== service.slug).map((s) => ({
          id: s.slug,
          name: s.shortName,
          iconKey: s.iconKey,
          image: s.anchorImage || s.image,
          description: s.tagline,
          href: `/${s.slug}`,
        }))}
        asAnchors={false}
        uniform
      />

      {/* NEIGHBORHOODS (moved to bottom) */}
      <section className="section">
        <div className="container">
          <div className="section-header center">
            <h2>Neighborhoods We Serve In San Diego</h2>
            <p>Free in-home estimates across the City of San Diego and surrounding county.</p>
          </div>

          <div className="neighborhood-grid">
            {MAIN_LOCATION.neighborhoods.map((n) => (
              <div key={n} className="neighborhood-card">
                <PinIcon size={14} />
                <span>{n}</span>
              </div>
            ))}
          </div>

          <div className="landmarks">
            <p>
              <strong>ZIP codes served (City of San Diego):</strong> {MAIN_LOCATION.zips.join(', ')}.
            </p>
            <p>
              <strong>Nearby San Diego County cities we also serve:</strong>{' '}
              {LOCATIONS.filter((l) => l.type === 'secondary').map((l, i) => (
                <span key={l.slug}>
                  {i > 0 ? ', ' : ''}
                  <Link href={`/${l.slug}`}>{l.city}</Link>
                </span>
              ))}
              .
            </p>
            <p>
              <a href={MAIN_LOCATION.wikipediaUrl} target="_blank" rel="noopener noreferrer">
                Wikipedia San Diego
              </a>
            </p>
          </div>
        </div>
      </section>

      <FinalCTA
        defaultProjectType={service.shortName}
        heading={local?.headers.finalCtaH3 || `Get A Free ${service.shortName} Installation Quote`}
        headingAs="h3"
      />
    </>
  );
}
