import { SITE } from '@/lib/areas';
import { CARPET_OFFERS, INSTALLED_PRICING, formatPrice } from '@/lib/pricing';
import FinancingSection from '@/components/FinancingSection';

// Carpet-only sections from the agency's full carpet package (2026-11-29). Prices come from
// lib/pricing.ts (CARPET_OFFERS and INSTALLED_PRICING) and match the cost-to-install-carpet blog,
// so the tables, the Service OfferCatalog schema, and the blog never quote different numbers.
// Labor-only installs of customer-bought carpet are deliberately not offered (client, 2026-11-29).
// Left out until the client confirms: a 48-hour booking promise, a mobile showroom with
// warehouse pickup, "97% 5-star", and "13+ years" (the owner has 15).

const PHONE = SITE.phone.replace('+1 ', '');
const CARPET = INSTALLED_PRICING['carpet-flooring-san-diego'];

const ROOMS = [
  { space: '150 sq ft standard bedroom', sqft: 150, tier: 'Budget polyester or textured plush' },
  { space: '300 sq ft primary bedroom', sqft: 300, tier: 'Stain-resistant nylon or frieze' },
  { space: '500 sq ft living room and hallway', sqft: 500, tier: 'High-traffic nylon, triexta, or Berber' },
  { space: '1,000 sq ft 3-bedroom floor', sqft: 1000, tier: 'Whole-floor residential or rental package' },
];

// Installed cost per sq ft by fiber, same figures as the cost-to-install-carpet blog table.
const FIBERS = [
  { fiber: 'Polyester', price: '$3.00 to $4.50', use: 'Budget-friendly bedrooms and fast San Diego rental turnovers' },
  { fiber: 'Olefin (Polypropylene)', price: '$2.50 to $4.00', use: 'Commercial offices, low-pile Berber loops, and moisture-prone slabs' },
  { fiber: 'Nylon', price: '$4.50 to $7.00', use: 'High-traffic living rooms, stairs, and busy family hallways' },
  { fiber: 'Triexta (SmartStrand)', price: '$5.00 to $8.00', use: 'Built-in pet and spill stain resistance with soft plush comfort' },
  { fiber: 'Wool', price: '$8.00 to $15.00', use: 'Luxury La Jolla, Del Mar, and Rancho Santa Fe custom installs' },
];

const money = (n: number) => `$${n.toLocaleString('en-US')}`;

export function CarpetCostSection() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-header center">
          <h2>San Diego Carpet Installation Cost Per Square Foot</h2>
        </div>
        <p className="aeo-answer-text" style={{ maxWidth: '75ch', margin: '0 auto 8px' }}>
          Installed residential carpet in San Diego County runs {formatPrice(CARPET.min)} to {formatPrice(CARPET.max)} per
          square foot for the carpet, 8 lb rebond pad, tack strips, and licensed labor combined. Call{' '}
          <a href={`tel:${SITE.phoneRaw}`}>{PHONE}</a> for a free in-home estimate. Every written quote itemizes carpet,
          tear-out, stair labor, and subfloor prep before installation day, with no markup hidden inside a
          &ldquo;free installation&rdquo; offer.
        </p>
        <div style={{ overflowX: 'auto' }}>
          <table className="cost-table cost-table-stack">
            <caption className="sr-only">Installed carpet cost per square foot in San Diego by carpet type</caption>
            <thead>
              <tr>
                <th scope="col">Carpet Type or Service</th>
                <th scope="col">Installed Cost in San Diego</th>
                <th scope="col">Typical Timeline</th>
                <th scope="col">Included by Zelo Flooring</th>
              </tr>
            </thead>
            <tbody>
              {CARPET_OFFERS.map((o) => (
                <tr key={o.label}>
                  <th scope="row">{o.label}</th>
                  <td data-label="Installed Cost in San Diego">
                    <strong>
                      {o.min === null || o.max === null
                        ? 'Flat quote after inspection'
                        : `${formatPrice(o.min)} to ${formatPrice(o.max)} per ${o.unit === 'step' ? 'step' : 'sq ft installed'}`}
                    </strong>
                  </td>
                  <td data-label="Typical Timeline">{o.timeline}</td>
                  <td data-label="Included by Zelo Flooring">{o.included}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="section-header center" style={{ marginTop: 48 }}>
          <h2>San Diego Carpet Installation Cost by Room Size and Fiber Type</h2>
        </div>
        <p style={{ maxWidth: '75ch', margin: '0 auto 8px' }}>
          Homeowners looking for affordable carpet installation in San Diego want real room totals, not vague
          square-yard quotes. At {formatPrice(CARPET.min)} to {formatPrice(CARPET.max)} per square foot installed with
          8 lb rebond pad, a single bedroom starts around {money(150 * CARPET.min)} and a 1,000 sq ft three-bedroom floor
          runs {money(1000 * CARPET.min)} to {money(1000 * CARPET.max)} before stairs or subfloor repair. Rental-grade
          polyester keeps costs at the low end.
        </p>
        <div style={{ overflowX: 'auto' }}>
          <table className="cost-table cost-table-stack">
            <caption className="sr-only">Estimated installed carpet cost by room size in San Diego</caption>
            <thead>
              <tr>
                <th scope="col">Typical San Diego Space</th>
                <th scope="col">Estimated Installed Total</th>
                <th scope="col">Common Material Tier</th>
              </tr>
            </thead>
            <tbody>
              {ROOMS.map((r) => (
                <tr key={r.space}>
                  <th scope="row">{r.space}</th>
                  <td data-label="Estimated Installed Total">
                    <strong>{money(r.sqft * CARPET.min)} to {money(r.sqft * CARPET.max)}</strong>
                  </td>
                  <td data-label="Common Material Tier">{r.tier}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ overflowX: 'auto', marginTop: 24 }}>
          <table className="cost-table cost-table-stack">
            <caption className="sr-only">Installed carpet cost per square foot by fiber type</caption>
            <thead>
              <tr>
                <th scope="col">Carpet Fiber</th>
                <th scope="col">Installed Cost Per Sq Ft</th>
                <th scope="col">Best San Diego Use</th>
              </tr>
            </thead>
            <tbody>
              {FIBERS.map((f) => (
                <tr key={f.fiber}>
                  <th scope="row">{f.fiber}</th>
                  <td data-label="Installed Cost Per Sq Ft"><strong>{f.price}</strong></td>
                  <td data-label="Best San Diego Use">{f.use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p style={{ fontSize: '0.9rem', textAlign: 'center' }}>
          Totals include carpet, 8 lb pad, and labor. Exact pricing comes from a free in-home measure.
        </p>

        <h3 style={{ marginTop: 40, textAlign: 'center' }}>Zelo Flooring Carpet Credentials at a Glance</h3>
        <div style={{ overflowX: 'auto' }}>
          <table className="cost-table">
            <caption className="sr-only">Zelo Flooring license, ratings, and carpet installation details</caption>
            <tbody>
              <tr><th scope="row">Company</th><td>{SITE.name}, a {SITE.numberOfEmployees}-person San Diego flooring crew</td></tr>
              <tr><th scope="row">Owner and Lead Installer</th><td>Endri Zelollari, {SITE.ownerExperienceYears} years installing floors</td></tr>
              <tr>
                <th scope="row">California License</th>
                <td>
                  <a href={SITE.licenseDetails.issuerUrl} target="_blank" rel="noopener noreferrer">CSLB</a>{' '}
                  {SITE.licenseDetails.classification} {SITE.licenseDetails.classificationName} #{SITE.license}, bonded and insured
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
                  <a href={SITE.bbbUrl} target="_blank" rel="noopener noreferrer">BBB A+ accredited</a> since 2022, Thumbtack
                  Top Pro 2023 to 2025, hired {SITE.hiredCount}+ times through Thumbtack
                </td>
              </tr>
              <tr><th scope="row">Installed Carpet Range</th><td>{formatPrice(CARPET.min)} to {formatPrice(CARPET.max)} per sq ft with 8 lb rebond pad</td></tr>
              <tr><th scope="row">Financing</th><td>Sunbit pay-over-time plans from $60 to $10,000</td></tr>
              <tr><th scope="row">Based In</th><td>Mira Mesa, San Diego, serving all of San Diego County</td></tr>
              <tr><th scope="row">Phone and Hours</th><td><a href={`tel:${SITE.phoneRaw}`}>{PHONE}</a>, daily 7am to 7pm</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export function CarpetDetailSections() {
  return (
    <>
      <section className="section section-cream">
        <div className="container" style={{ maxWidth: '80ch' }}>
          <div className="section-header center">
            <h2>Power-Stretched Installs With 8 lb Pad vs Big-Box Free Installation</h2>
          </div>
          <p>
            National chains advertise free carpet installation, then fold the labor into marked-up square-yard prices,
            pad upgrades, and stair surcharges. Their subcontracted crews often use only a knee kicker instead of a power
            stretcher, which leaves carpet rippling within one to two years.
          </p>
          <p>
            Every residential room we carpet uses tackless installation. Angled tack strips around the perimeter grip the
            carpet with no exposed nails, so we can power-stretch it tight after measuring roll widths, seam direction,
            closets, and stair wraps at your free estimate. An 8 lb rebond pad is standard with no upcharge, and most
            customers save 15% to 30% compared to national chains.
          </p>
          <ul className="checklist">
            <li><span><strong>Short-notice scheduling.</strong> When other San Diego installers are booked weeks out, our Mira Mesa crew fits urgent move-ins and rental turnovers onto the schedule quickly.</span></li>
            <li><span><strong>Samples brought to your home.</strong> Choose color, pile, and fiber in your own lighting, and our CSLB C-15 #{SITE.license} crew supplies and installs it.</span></li>
            <li><span><strong>Furniture, tear-out, and baseboards.</strong> We move heavy beds and dressers, pull old carpet, pad, and staples, haul it away, and install new baseboards on request.</span></li>
            <li><span><strong>Stairs, condos, and transitions.</strong> Open and irregular staircases, upstairs condos, and clean carpet-to-tile or carpet-to-vinyl transitions, finished in one visit.</span></li>
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: '80ch' }}>
          <div className="section-header center">
            <h2>Concrete Slab Prep, Squeaky Subfloor Fixes, and Condo HOA Acoustic Pad</h2>
          </div>
          <p>
            Across Mira Mesa, Scripps Ranch, Poway, and Chula Vista, concrete slabs often have chipped edges where old tack
            strips pulled out, which we patch or re-anchor before new strips go down, adding a moisture-barrier pad where the
            slab calls for it. On two-story homes with plywood subfloors, we screw down squeaky spots before laying pad so
            upstairs rooms stay quiet.
          </p>
          <p>
            In Downtown San Diego, UTC, La Jolla, and Coronado condos, we supply high-density acoustic pad rated for HOA
            IIC and STC sound rules, along with copies of our CSLB license and insurance certificates for the building
            manager.
          </p>
        </div>
      </section>

      <FinancingSection heading="Flexible Carpet Financing in San Diego With Sunbit" cream>
        <p className="aeo-answer">
          Replacing carpet across several rooms does not require draining your savings upfront. Zelo Flooring offers
          pay-over-time carpet financing through Sunbit on qualifying San Diego projects from $60 to $10,000. Call{' '}
          <a href={`tel:${SITE.phoneRaw}`}>{PHONE}</a> to check your options during your free in-home estimate.
        </p>
      </FinancingSection>

      <section className="section">
        <div className="container" style={{ maxWidth: '80ch' }}>
          <div className="section-header center">
            <h2>What to Expect Before, During, and After San Diego Carpet Installation</h2>
          </div>
          <ul className="checklist">
            <li><span><strong>Before installation day.</strong> Finish any painting first, clear closets and small breakables, and tell us which heavy beds or dressers need moving.</span></li>
            <li><span><strong>During installation day.</strong> Our CSLB C-15 #{SITE.license} crew removes old carpet and pad, pulls staples, patches slab edges, fixes subfloor squeaks, and power-stretches the new carpet wall to wall.</span></li>
            <li><span><strong>After installation day.</strong> We vacuum loose fibers, check transitions and door clearance over the thicker pile, and walk through every room with you before final payment.</span></li>
          </ul>
        </div>
      </section>
    </>
  );
}
