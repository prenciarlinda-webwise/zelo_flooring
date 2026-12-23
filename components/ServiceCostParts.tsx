import { SITE } from '@/lib/areas';
import { formatPrice, type ServiceOffer } from '@/lib/pricing';

// Shared pieces of the per-service cost sections (carpet, vinyl): the price-by-type table
// (same rows that feed the Service OfferCatalog schema) and the credentials table.

export function OfferTable({ offers, firstCol, caption }: { offers: ServiceOffer[]; firstCol: string; caption: string }) {
  return (
    <div style={{ overflowX: 'auto' }}>
      <table className="cost-table cost-table-stack">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>
            <th scope="col">{firstCol}</th>
            <th scope="col">Installed Cost in San Diego</th>
            <th scope="col">Typical Timeline</th>
            <th scope="col">Included by Zelo Flooring</th>
          </tr>
        </thead>
        <tbody>
          {offers.map((o) => (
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
  );
}

export function CredentialsTable({ title, rangeLabel, rangeValue }: { title: string; rangeLabel: string; rangeValue: string }) {
  const PHONE = SITE.phone.replace('+1 ', '');
  return (
    <>
      <h3 style={{ marginTop: 40, textAlign: 'center' }}>{title}</h3>
      <div style={{ overflowX: 'auto' }}>
        <table className="cost-table">
          <caption className="sr-only">Zelo Flooring license, ratings, and contact details</caption>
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
            <tr><th scope="row">{rangeLabel}</th><td>{rangeValue}</td></tr>
            <tr><th scope="row">Financing</th><td>Sunbit pay-over-time plans from $60 to $10,000</td></tr>
            <tr><th scope="row">Based In</th><td>Mira Mesa, San Diego, serving all of San Diego County</td></tr>
            <tr><th scope="row">Phone and Hours</th><td><a href={`tel:${SITE.phoneRaw}`}>{PHONE}</a>, daily 7am to 7pm</td></tr>
          </tbody>
        </table>
      </div>
    </>
  );
}
