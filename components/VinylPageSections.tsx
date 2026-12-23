import { SITE } from '@/lib/areas';
import { INSTALLED_PRICING, VINYL_OFFERS, formatPrice } from '@/lib/pricing';
import FinancingSection from '@/components/FinancingSection';
import { OfferTable, CredentialsTable } from '@/components/ServiceCostParts';

// Full on-page build for /vinyl-flooring-san-diego (2026-11-29), same structure as the carpet
// page. All prices come from lib/pricing.ts and match the vinyl-plank-flooring-cost blog. The
// review-driven bullets come from real Thumbtack reviews (Leah A., Ian R., Tatyana M.).

const PHONE = SITE.phone.replace('+1 ', '');
const LVP = INSTALLED_PRICING['vinyl-flooring-san-diego'];
const money = (n: number) => `$${n.toLocaleString('en-US')}`;

const ROOMS = [
  { space: '150 sq ft single room', sqft: 150 },
  { space: '300 sq ft two bedrooms', sqft: 300 },
  { space: '500 sq ft kitchen and living room', sqft: 500 },
  { space: '1,000 sq ft whole home', sqft: 1000 },
  { space: '1,500 sq ft whole home', sqft: 1500 },
];

// Material cost and lifespan by wear layer, same figures as the vinyl-plank-flooring-cost blog.
const WEAR_LAYERS = [
  { layer: '6 mil', price: '$1.50 to $2.50', use: 'Closets and light-use bedrooms only', life: '5 to 8 years' },
  { layer: '12 mil', price: '$2.50 to $4.00', use: 'Standard residential, low traffic', life: '10 to 15 years' },
  { layer: '20 mil', price: '$3.50 to $6.00', use: 'Homes with dogs, kids, and beach sand', life: '15 to 20 years' },
  { layer: '22 to 28 mil', price: '$5.00 to $9.00', use: 'Rentals, multifamily, and retail', life: '20+ years' },
];

export function VinylCostSection() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-header center">
          <h2>San Diego Vinyl Plank Flooring Installation Cost Per Square Foot</h2>
        </div>
        <p className="aeo-answer-text" style={{ maxWidth: '75ch', margin: '0 auto 8px' }}>
          Installed luxury vinyl plank in San Diego County runs {formatPrice(LVP.min)} to {formatPrice(LVP.max)} per square
          foot for materials and labor, with premium thick SPC lines reaching $10 to $16. Call{' '}
          <a href={`tel:${SITE.phoneRaw}`}>{PHONE}</a> for a free in-home estimate. Every written quote lists tear-out,
          slab prep, and transitions as their own lines, so the price you approve is the price you pay.
        </p>
        <OfferTable offers={VINYL_OFFERS} firstCol="Vinyl Plank Type or Service" caption="Installed vinyl plank flooring cost per square foot in San Diego by type" />

        <div className="section-header center" style={{ marginTop: 48 }}>
          <h2>San Diego Vinyl Plank Flooring Cost by Room Size and Wear Layer</h2>
        </div>
        <p style={{ maxWidth: '75ch', margin: '0 auto 8px' }}>
          At {formatPrice(LVP.min)} to {formatPrice(LVP.max)} per square foot installed, a single 150 sq ft room runs about{' '}
          {money(150 * LVP.min)} to {money(150 * LVP.max)}, and a 1,500 sq ft whole home runs {money(1500 * LVP.min)} to{' '}
          {money(1500 * LVP.max)} before slab grinding or stairs. The wear layer drives most of the material price, and it
          matters more than plank thickness for homes with pets.
        </p>
        <div style={{ overflowX: 'auto' }}>
          <table className="cost-table cost-table-stack">
            <caption className="sr-only">Estimated installed vinyl plank cost by room size in San Diego</caption>
            <thead>
              <tr>
                <th scope="col">Typical San Diego Space</th>
                <th scope="col">Estimated Installed Total</th>
              </tr>
            </thead>
            <tbody>
              {ROOMS.map((r) => (
                <tr key={r.space}>
                  <th scope="row">{r.space}</th>
                  <td data-label="Estimated Installed Total">
                    <strong>{money(r.sqft * LVP.min)} to {money(r.sqft * LVP.max)}</strong>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ overflowX: 'auto', marginTop: 24 }}>
          <table className="cost-table cost-table-stack">
            <caption className="sr-only">Vinyl plank material cost and lifespan by wear layer</caption>
            <thead>
              <tr>
                <th scope="col">Wear Layer</th>
                <th scope="col">Material Cost Per Sq Ft</th>
                <th scope="col">Best San Diego Use</th>
                <th scope="col">Typical Lifespan</th>
              </tr>
            </thead>
            <tbody>
              {WEAR_LAYERS.map((w) => (
                <tr key={w.layer}>
                  <th scope="row">{w.layer}</th>
                  <td data-label="Material Cost Per Sq Ft"><strong>{w.price}</strong></td>
                  <td data-label="Best San Diego Use">{w.use}</td>
                  <td data-label="Typical Lifespan">{w.life}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p style={{ fontSize: '0.9rem', textAlign: 'center' }}>
          Room totals include material and labor. Exact pricing comes from a free in-home measure and slab test.
        </p>

        <CredentialsTable
          title="Zelo Flooring Vinyl Plank Credentials at a Glance"
          rangeLabel="Installed LVP Range"
          rangeValue={`${formatPrice(LVP.min)} to ${formatPrice(LVP.max)} per sq ft, slab moisture and flatness test included`}
        />
      </div>
    </section>
  );
}

export function VinylDetailSections() {
  return (
    <>
      <VinylBrandsSection />

      <section className="section">
        <div className="container" style={{ maxWidth: '80ch' }}>
          <div className="section-header center">
            <h2>Slab-Tested Vinyl Plank Installs vs Big-Box Click-Lock Jobs</h2>
          </div>
          <p>
            Most failed LVP floors in San Diego fail because of the slab, not the plank. Big-box subcontractors often float
            click-lock straight over concrete that is outside the manufacturer&apos;s 3/16 inch over 10 feet flatness spec,
            and the floor starts peaking, gapping, or sounding hollow within months.
          </p>
          <p>
            Every Zelo vinyl job starts with a 10-foot straight edge and a moisture test on the slab. We grind, patch, or
            self-level before a plank goes down, drop the material off 48 hours early to acclimate, and list prep as its own
            line in your written quote.
          </p>
          <p>
            In Downtown San Diego, Mission Valley, and UTC condos, we install sound underlayment with documented IIC 50+
            ratings and give the HOA spec sheets plus our CSLB license and insurance certificates. In pre-1985 homes, we
            test old vinyl adhesive for asbestos before any tear-out.
          </p>
          <ul className="checklist">
            <li><span><strong>Squeaky subfloors fixed first.</strong> We screw down and shim noisy wood subfloors before the vinyl goes over them, so the new floor is quiet.</span></li>
            <li><span><strong>Failed vinyl jobs repaired.</strong> We fix rushed vinyl work from other installers, from peaking seams to planks laid over an uneven slab.</span></li>
            <li><span><strong>Carpet to LVP, start to finish.</strong> We pull old carpet, pad, and tack strip, prep the floor, and install LVP with clean transitions to carpet and tile.</span></li>
            <li><span><strong>On time, with a tidy site.</strong> An owner-led crew that cleans up daily and walks the finished floor with you before final payment.</span></li>
          </ul>
        </div>
      </section>

      <FinancingSection heading="Flexible Vinyl Flooring Financing in San Diego With Sunbit" cream>
        <p className="aeo-answer">
          A whole-home LVP upgrade does not have to come out of savings all at once. Zelo Flooring offers pay-over-time
          financing through Sunbit on qualifying San Diego projects from $60 to $10,000. Call{' '}
          <a href={`tel:${SITE.phoneRaw}`}>{PHONE}</a> to check your options during your free in-home estimate.
        </p>
      </FinancingSection>

      <section className="section">
        <div className="container" style={{ maxWidth: '80ch' }}>
          <div className="section-header center">
            <h2>What to Expect Before, During, and After Vinyl Plank Installation</h2>
          </div>
          <ul className="checklist">
            <li><span><strong>Before installation day.</strong> Clear small items and breakables, tell us which heavy furniture needs moving, and we drop off the planks 48 hours early to acclimate.</span></li>
            <li><span><strong>During installation.</strong> Our CSLB C-15 #{SITE.license} crew removes the old flooring, tests and preps the slab, undercuts door jambs, and installs underlayment, planks, transitions, and trim.</span></li>
            <li><span><strong>After installation.</strong> We clean up, check every transition and door swing, and walk the floor with you before final payment.</span></li>
          </ul>
        </div>
      </section>
    </>
  );
}


// Vinyl-only section from the agency's SERP teardown (2026-11-29). Targets
// "vinyl plank flooring contractor san diego" and "coretec vinyl plank flooring san diego".
// The agency copy also invited customers to buy boxes from a Miramar Road warehouse and hire
// us for labor only; that was left out because the client does not offer labor-only installs.
export function VinylBrandsSection() {
  const PHONE = SITE.phone.replace('+1 ', '');
  return (
    <section className="section section-cream">
      <div className="container" style={{ maxWidth: '80ch' }}>
        <div className="section-header center">
          <h2>Top Waterproof Vinyl Plank Brands We Install Across San Diego</h2>
        </div>
        <p>
          As a licensed vinyl plank flooring contractor in San Diego, our crew supplies and installs every major
          residential and commercial line, including COREtec, MSI, Shaw, Mohawk, Karndean, Paradigm, Lions Floor,
          Hallmark, and Armstrong waterproof vinyl plank. You compare real samples in your own lighting at a free
          in-home consultation. Call <a href={`tel:${SITE.phoneRaw}`}>{PHONE}</a> to book one.
        </p>
        <p>
          For San Diego homes with dogs and active kids, skip bargain thin planks. A rigid-core SPC or thick WPC plank
          with at least a 20 mil wear layer holds up to claws and tracked-in beach sand, where a 6 to 12 mil budget plank
          scratches through within a few years.
        </p>
      </div>
    </section>
  );
}
