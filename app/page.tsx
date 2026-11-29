import LeadFormHero from '@/components/LeadFormHero';
import ProjectGallery from '@/components/ProjectGallery';
import BehindTheScenes from '@/components/BehindTheScenes';
import ServiceAnchorGrid from '@/components/ServiceAnchorGrid';
import StatsRibbon from '@/components/StatsRibbon';
import AlternatingSection from '@/components/AlternatingSection';
import TrustindexWidget from '@/components/TrustindexWidget';
import CouponsBlock from '@/components/CouponsBlock';
import FaqList from '@/components/FaqList';
import ServiceAreaLinks from '@/components/ServiceAreaLinks';
import FinalCTA from '@/components/FinalCTA';
import Link from 'next/link';
import { ArrowIcon } from '@/components/Icons';
import { SERVICES } from '@/lib/services';
import { PUBLISHED_BLOG_POSTS } from '@/lib/blog-posts';
import { INSTALLED_PRICING, FINANCING, formatPrice } from '@/lib/pricing';
import FinancingSection from '@/components/FinancingSection';
import { SITE } from '@/lib/areas';

// 2026-11-29 homepage rebuild. The homepage owns "flooring installation San Diego" and
// "flooring contractor / company San Diego" (it has the authority; /flooring-san-diego
// ranked for nothing while both chased the same term). Material-specific terms route to
// the 8 service pages. Removed from this page on purpose: TrustedPartnersRibbon (its loop
// repeated the partner name ~70 times in the HTML), CareersBanner (job ads mid sales
// funnel, /careers stays in the header and footer), and WhyChooseUs (replaced by the
// big-box comparison section below). The components themselves are untouched.

// Pinned buying guides, chosen to match the current goals (carpet, LVP, flooring
// contractor) instead of the newest posts, which had put 4 rubber posts here. Filtered
// through PUBLISHED_BLOG_POSTS so an unpublished slug can never render a 404 link.
const HOME_PINNED_SLUGS = ['cost-to-install-carpet', 'vinyl-plank-flooring-cost', 'how-to-choose-a-flooring-company'];
const HOME_PINNED_GUIDES = HOME_PINNED_SLUGS.map((slug) =>
  PUBLISHED_BLOG_POSTS.find((p) => p.slug === slug),
).filter((p): p is (typeof PUBLISHED_BLOG_POSTS)[number] => Boolean(p));

// Row order for the services grid and the cost table: the two goal services first.
const SERVICE_ORDER = [
  'vinyl-flooring-san-diego',
  'carpet-flooring-san-diego',
  'hardwood-flooring-san-diego',
  'tile-flooring-san-diego',
  'rubber-flooring-san-diego',
  'laminate-flooring-san-diego',
  'cork-flooring-san-diego',
  'vinyl-composition-tile-flooring-san-diego',
];
const PHONE = SITE.phone.replace('+1 ', '');

// Real Thumbtack reviews, supplied by the client's agency 2026-11-29 from Endri's Thumbtack
// profile. Thumbtack blocks automated fetches, so the wording could NOT be checked here:
// compare each quote against the live Thumbtack profile before deploying. Rendered as
// plain server HTML (all 6 at once) so crawlers that don't run JavaScript still see them.
// Deliberately NOT marked up as Review JSON-LD: third-party platform reviews don't qualify
// for Google review snippets.
const HOME_REVIEWS = [
  { name: 'Faramarz R.', date: 'May 2026', project: 'Carpet replacement, rental home', quote: 'Zelo Flooring is one of the better flooring companies I have worked with. Endri was very courteous and professional. We met at my rental, he assessed the scope of work, provided a very fair and competitive estimate, and his team took care of replacing the carpet in less than one day. Quality of workmanship was great.' },
  { name: 'Leah A.', date: 'July 2024', project: 'Carpet to LVP and squeaky subfloor repair', quote: 'Endri and team were great to work with. I was nervous about finding an installer who could fix my squeaking subfloors that bothered me for 4 years when replacing carpet with LVP in our main bedroom. Zelo Flooring fixed the subfloor and installed the LVP, and I finally have quiet floors.' },
  { name: 'Tatyana M.', date: 'September 2024', project: 'Vinyl and carpet, commercial space', quote: 'If you want to get the job done perfectly by people who show up on time, do a great job, keep the site tidy, and give you a reasonable quote, go ahead with these guys. The owner is very pleasant to deal with, timely, and quick.' },
  { name: 'Dave Z.', date: 'April 2024', project: 'Plush carpet, attic room', quote: 'Endri and Zelo Flooring exceeded my expectations. Endri expertly installed carpet in my attic room and wrapped up ahead of schedule. Their professionalism, honesty, and tailored service make Zelo Flooring my top recommendation for quality flooring services.' },
  { name: 'Ian R.', date: 'March 2024', project: 'Commercial vinyl floor repair', quote: "Endri is a pro, very knowledgeable and straightforward. He repaired someone else's hasty vinyl job and went above and beyond my expectations. I will be using his company in the future." },
  { name: 'Hao L.', date: 'April 2026', project: 'Carpet re-stretching, 5 rooms', quote: 'Did a great job for carpet re-stretching across 5 rooms. Price is very reasonable.' },
];

// Title Case questions (sitewide heading rule), each answer has a call CTA in its first
// 60 words (GEO/AEO rule). FaqList emits the matching FAQPage JSON-LD from this array.
const HOME_FAQS = [
  {
    q: 'How Much Does Flooring Installation Cost in San Diego?',
    a: `Most San Diego flooring installation runs $3 to $15 per square foot for material and labor combined. Carpet runs $3 to $8, luxury vinyl plank $4 to $9, laminate $2.50 to $8, and hardwood $8 to $20. Call ${PHONE} for a free in-home estimate and an exact written quote.`,
  },
  {
    q: 'Are You a Licensed Flooring Contractor in San Diego?',
    a: `Yes. Zelo Flooring is a CSLB C-15 licensed San Diego flooring contractor (#${SITE.license}), bonded and insured, BBB A+ accredited, and a Thumbtack Top Pro from 2023 to 2025. You can verify the license free on the CSLB website. Call ${PHONE} to book your free estimate.`,
  },
  {
    q: 'Do You Test Concrete Slabs for Moisture and Level Uneven Subfloors?',
    a: `Yes. Every slab job gets a moisture test and a flatness check before installation. Call ${PHONE} to include it in your free estimate. If we find high spots, dips, or moisture, the grinding, self-leveling, or vapor barrier cost is listed as its own line in your written quote before any work starts.`,
  },
  {
    q: 'Do You Offer Financing or Payment Plans for Flooring Installation in San Diego?',
    a: `Yes. Zelo Flooring offers financing through Sunbit on projects from $60 to $10,000, with 4 interest-free payments or 3 to 24 month plans for qualifying homeowners. Call ${PHONE} to check your options at your free estimate. It takes about 30 seconds, and the soft credit check does not affect your credit score.`,
  },
];

export default function HomePage() {
  const anchorItems = SERVICE_ORDER.map((slug) => SERVICES.find((s) => s.slug === slug))
    .filter((s): s is (typeof SERVICES)[number] => Boolean(s))
    .map((s) => ({
      id: s.slug,
      name: s.shortName,
      iconKey: s.iconKey,
      image: s.anchorImage || s.image,
      description: s.tagline,
      href: `/${s.slug}`,
    }));

  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${SITE.url}/#webpage`,
    url: SITE.url,
    name: `Flooring Installation San Diego CA - ${SITE.name}`,
    isPartOf: { '@id': `${SITE.url}/#website` },
    about: { '@id': `${SITE.url}/#business` },
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['.lead-hero-value', '.aeo-answer', '.faq-list .faq-q', '.faq-list .faq-body'],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <LeadFormHero
        h1="Flooring Installation in San Diego, CA"
        valueProp={`Zelo Flooring provides licensed flooring installation in San Diego, CA for homes and businesses. Led by owner Endri under CSLB C-15 #${SITE.license}, our Mira Mesa crew installs carpet, waterproof LVP, hardwood, laminate, tile, and rubber flooring with slab moisture testing, written quotes that list prep separately, and free in-home estimates.`}
        image="/img/projects/2025-showcase/stair-02.jpg"
        imageAlt="Hardwood flooring installed by Zelo Flooring in a San Diego home with an ocean view"
      />

      <StatsRibbon />

      <ServiceAnchorGrid
        heading="Flooring Installation Services in San Diego"
        subheading="Every San Diego home handles foot traffic, coastal air, and slab movement differently. Our own crew installs eight flooring types, from tear-out and slab prep through final trim. Tap a service for installed pricing and local job photos."
        items={anchorItems}
        asAnchors={false}
        featuredIds={['vinyl-flooring-san-diego', 'carpet-flooring-san-diego']}
      />

      <section className="section">
        <div className="container">
          <div className="section-header center">
            <h2>San Diego Flooring Installation Cost Per Square Foot</h2>
          </div>
          <p className="aeo-answer" style={{ maxWidth: '75ch', margin: '0 auto 8px' }}>
            Most San Diego flooring projects land between $3 and $15 per square foot installed, depending on
            material, layout, and slab prep. Call <a href={`tel:${SITE.phoneRaw}`}>{PHONE}</a> or book a free
            in-home estimate for an exact written quote, with tear-out, slab prep, and trim listed as separate
            lines so nothing surprises you mid-job.
          </p>
          <div style={{ overflowX: 'auto' }}>
            <table className="cost-table cost-table-stack">
              <caption className="sr-only">Installed flooring cost per square foot in San Diego by material</caption>
              <thead>
                <tr>
                  <th scope="col">Flooring</th>
                  <th scope="col">Installed Cost Per Sq Ft</th>
                  <th scope="col">Typical Timeline</th>
                  <th scope="col">What Zelo Flooring Includes</th>
                </tr>
              </thead>
              <tbody>
                {SERVICE_ORDER.filter((slug) => INSTALLED_PRICING[slug]).map((slug) => {
                  const p = INSTALLED_PRICING[slug];
                  return (
                    <tr key={slug}>
                      <th scope="row">
                        <Link href={`/${slug}`}>{p.label}</Link>
                      </th>
                      <td data-label="Installed Cost Per Sq Ft">
                        <strong>
                          {formatPrice(p.min)} to {formatPrice(p.max)}
                        </strong>
                      </td>
                      <td data-label="Typical Timeline">{p.timeline}</td>
                      <td data-label="What Zelo Flooring Includes">{p.included}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p style={{ fontSize: '0.9rem', textAlign: 'center' }}>
            Ranges cover material and professional labor. Exact pricing comes from a free in-home measure.
          </p>

          <h3 style={{ marginTop: 40, textAlign: 'center' }}>Zelo Flooring at a Glance</h3>
          <div style={{ overflowX: 'auto' }}>
            <table className="cost-table">
              <caption className="sr-only">Zelo Flooring license, ratings, and contact details</caption>
              <tbody>
                <tr>
                  <th scope="row">Company</th>
                  <td>{SITE.name}, a {SITE.numberOfEmployees}-person San Diego flooring crew, in business since {SITE.yearEstablished}</td>
                </tr>
                <tr>
                  <th scope="row">Owner and Lead Installer</th>
                  <td>Endri Zelollari, background checked, {SITE.ownerExperienceYears} years installing floors</td>
                </tr>
                <tr>
                  <th scope="row">Based In</th>
                  <td>Mira Mesa, San Diego, serving all of San Diego County</td>
                </tr>
                <tr>
                  <th scope="row">California License</th>
                  <td>
                    <a href={SITE.licenseDetails.issuerUrl} target="_blank" rel="noopener noreferrer">CSLB</a>{' '}
                    {SITE.licenseDetails.classification} {SITE.licenseDetails.classificationName} #{SITE.license},
                    bonded and insured, active through December 2027
                  </td>
                </tr>
                <tr>
                  <th scope="row">Rating</th>
                  <td>
                    {SITE.rating.value.toFixed(1)} stars across{' '}
                    <a href={SITE.thumbtackUrl} target="_blank" rel="noopener noreferrer">{SITE.rating.count} Thumbtack reviews</a>,
                    plus 5.0 stars on Google
                  </td>
                </tr>
                <tr>
                  <th scope="row">Accreditation</th>
                  <td>
                    <a href={SITE.bbbUrl} target="_blank" rel="noopener noreferrer">BBB A+ accredited</a> since October
                    2022, Thumbtack Top Pro 2023, 2024, and 2025
                  </td>
                </tr>
                <tr>
                  <th scope="row">Track Record</th>
                  <td>{SITE.projectsCompleted}+ completed projects, hired {SITE.hiredCount}+ times through Thumbtack</td>
                </tr>
                <tr>
                  <th scope="row">Estimates</th>
                  <td>Free in-home estimate with samples brought to you</td>
                </tr>
                <tr>
                  <th scope="row">Payment Methods</th>
                  <td>{SITE.paymentMethods.join(', ')}</td>
                </tr>
                <tr>
                  <th scope="row">Consumer Financing</th>
                  <td>
                    Sunbit pay-over-time plans from ${FINANCING.min} to ${FINANCING.max.toLocaleString('en-US')}, with 4
                    interest-free payments or 3 to 24 month terms
                  </td>
                </tr>
                <tr>
                  <th scope="row">Phone and Hours</th>
                  <td>
                    <a href={`tel:${SITE.phoneRaw}`}>{PHONE}</a>, daily 7am to 7pm
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <FinancingSection heading="Flexible Flooring Financing in San Diego With Sunbit">
            <p className="aeo-answer">
              Replacing old carpet or damaged floors should not mean draining your savings at once. Zelo Flooring
              offers pay-over-time financing through Sunbit on qualifying San Diego projects from ${FINANCING.min} to
              ${FINANCING.max.toLocaleString('en-US')}. Call <a href={`tel:${SITE.phoneRaw}`}>{PHONE}</a> to check your
              options during your free in-home estimate.
            </p>
      </FinancingSection>

      <AlternatingSection
        title="Why San Diego Homeowners Hire a Local Flooring Contractor Over Big-Box Stores"
        paragraphs={[
          'Big-box stores and national shop-at-home chains sell you the flooring, then hand the install to whichever subcontractor crew is free that week. With Zelo Flooring you deal directly with a licensed San Diego flooring contractor, from the first slab reading to the final walkthrough.',
          'Without showroom overhead or sales commissions built into the price, most customers save 15% to 30% compared to national flooring companies, and the owner-led crew that quotes your job is the same crew that installs it.',
        ]}
        bullets={[
          'Written quotes that list tear-out, slab prep, and trim as separate lines',
          'Owner Endri oversees every job, no rotating subcontractors',
          'Samples brought to your home so you choose in your own lighting',
          'After-hours and weekend installs for offices, gyms, and schools',
          `CSLB ${SITE.licenseDetails.classification} #${SITE.license}, bonded, insured, BBB A+`,
        ]}
        image="/img/projects/2025-showcase/room-04.jpg"
        imageContain
        reverse
        background="cream"
        cta={{ label: 'About Our Team', href: '/about-us' }}
      />

      <section className="section">
        <div className="container">
          <div className="section-header center">
            <h2>Concrete Slab Prep, Moisture Testing, and HOA Sound Rules</h2>
          </div>
          <div style={{ maxWidth: '75ch', margin: '0 auto' }}>
            <p>
              Most flooring failures in San Diego start under the floor. Many slabs here are out of the
              manufacturer&apos;s flatness tolerance, and homes near the coast push moisture vapor up through the
              concrete.
            </p>
            <p>
              Before LVP, engineered hardwood, or tile goes down, we test the slab for moisture, check flatness
              with a 10-foot straight edge, grind high spots, and self-level low ones, so planks don&apos;t peak,
              gap, or click loose later. Coastal homes in La Jolla, Del Mar, Encinitas, and Coronado get vapor
              barriers and acclimation matched to marine air.
            </p>
            <p>
              Condos in Downtown San Diego, Mission Valley, and Coronado often need sound-rated underlayment with
              a documented IIC 50 or better rating. We supply the spec sheets, license, and insurance certificates
              your HOA board asks for. Call <a href={`tel:${SITE.phoneRaw}`}>{PHONE}</a> to book a slab check with
              your free estimate.
            </p>
          </div>
        </div>
      </section>

      <BehindTheScenes />

      <ProjectGallery heading="Recent San Diego Flooring Installations" />

      <section className="section">
        <div className="container">
          <div className="section-header center">
            <h2>Verified 5-Star Reviews From San Diego Homeowners</h2>
            <p>Real reviews from Zelo Flooring customers across San Diego County.</p>
          </div>
          <div className="home-reviews-grid">
            {HOME_REVIEWS.map((r) => (
              <article className="testimonial" key={r.name}>
                <div className="testimonial-stars-row">
                  <div className="stars" aria-label="5 out of 5 stars">★★★★★</div>
                  <span className="testimonial-source">Verified on Thumbtack</span>
                </div>
                <p className="testimonial-text">&ldquo;{r.quote}&rdquo;</p>
                <div className="testimonial-author">
                  <div className="testimonial-avatar">{r.name.charAt(0)}</div>
                  <div className="testimonial-name">
                    <strong>{r.name}</strong>
                    <span>{r.project}</span>
                    <span className="testimonial-date">{r.date}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p style={{ textAlign: 'center', margin: '24px 0 32px' }}>
            Read every review on{' '}
            <a href={SITE.thumbtackUrl} target="_blank" rel="noopener noreferrer">Thumbtack</a> and{' '}
            <a href={SITE.gbpUrl} target="_blank" rel="noopener noreferrer">Google</a>.
          </p>
          <TrustindexWidget src="https://cdn.trustindex.io/loader.js?4a1219e76b2c4743ce66d5610b3" />
        </div>
      </section>

      <CouponsBlock
        heading="Zelo Flooring Specials"
        subheading="Tap any offer to claim it. We will follow up within 1 business day."
      />

      <ServiceAreaLinks
        heading="San Diego County Cities We Serve From Mira Mesa"
        subheading="Coastal, central, North County, and South Bay communities."
        excludeAreas={['San Diego']}
        intro={[
          `We're based in Mira Mesa, centrally located across San Diego County, so a slab reading or a follow-up visit never turns into a half-day trip anywhere we serve. From La Jolla's coastal humidity to Rancho Santa Fe's estate lots and Escondido's inland heat, we adjust materials and subfloor prep to match the neighborhood before we ever quote a job.`,
          `We answer the phone daily from ${SITE.hoursDisplay.replace('Open daily ', '')}, hold a ${SITE.rating.value.toFixed(1)}-star rating across ${SITE.rating.count} Thumbtack reviews, and CSLB ${SITE.licenseDetails.classification} #${SITE.license} is verifiable free on the state license board site before you ever sign anything.`,
        ]}
      />

      <section className="section">
        <div className="container">
          <div className="section-header center">
            <h2>Flooring Installation Questions Answered for San Diego Buyers</h2>
          </div>
          <FaqList items={HOME_FAQS} />
        </div>
      </section>

      <section className="section section-cream">
        <div className="container">
          <div className="section-header center">
            <h2>Flooring Cost and Hiring Guides</h2>
            <p>Price breakdowns and hiring advice from our San Diego install crew.</p>
          </div>
          <div className="related-grid blog-guides-slider">
            {HOME_PINNED_GUIDES.map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}`} className="related-card">
                <div>
                  <strong>{p.title}</strong>
                  <span>{p.excerpt}</span>
                </div>
                <ArrowIcon size={14} />
              </Link>
            ))}
          </div>
          <div className="breakdown-cta" style={{ marginTop: 28, textAlign: 'center' }}>
            <Link href="/blog" className="btn btn-outline-orange">View all flooring guides</Link>
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
