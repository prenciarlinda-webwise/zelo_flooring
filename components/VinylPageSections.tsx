import { SITE } from '@/lib/areas';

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
