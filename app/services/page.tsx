import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import ContactCTA from '@/components/ContactCTA';
import ServiceAnchorGrid from '@/components/ServiceAnchorGrid';
import { SERVICES } from '@/lib/services';
import { SITE } from '@/lib/areas';

export const metadata: Metadata = {
  title: 'All Flooring Types We Install - 8 Floor Materials Compared',
  description: `Compare every flooring type we install: carpet, luxury vinyl plank, hardwood, laminate, tile, cork, rubber and VCT. Pick the right floor for your room and budget. Call ${SITE.phone}.`,
  alternates: { canonical: `${SITE.url}/services` },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Our Flooring Services"
        subtitle="From plush carpet to luxury hardwood - every type of flooring, installed by certified pros."
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Services' }]}
      />

      <ServiceAnchorGrid
        heading="Every Flooring Type We Install"
        subheading="Eight flooring services for San Diego homes and businesses, all installed by the same licensed Zelo team. Tap a service for pricing, brands, and project details."
        items={SERVICES.map((s) => ({
          id: s.slug,
          name: s.shortName,
          iconKey: s.iconKey,
          image: s.anchorImage || s.image,
          description: s.description,
          href: `/${s.slug}`,
        }))}
        asAnchors={false}
        featuredIds={['carpet-flooring-san-diego', 'vinyl-composition-tile-flooring-san-diego']}
      />

      <ContactCTA heading="Not Sure Which Flooring is Right for You?" />
    </>
  );
}
