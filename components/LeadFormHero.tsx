import Image from 'next/image';
import { PhoneIcon } from './Icons';
import EstimateForm from './EstimateForm';
import TrustMarquee from './TrustMarquee';
import { SITE } from '@/lib/areas';
import { TRUST_LOGOS, type TrustLogo } from '@/lib/trust-logos';

export type { TrustLogo };

type Props = {
  h1: string;
  valueProp: string;
  trustBullets?: string[];
  /** badges for the rolling ribbon under the hero; defaults to the sitewide set, [] hides it */
  trustLogos?: TrustLogo[];
  image: string; // hero photo url
  imageAlt: string;
  defaultProjectType?: string;
};

export default function LeadFormHero({ h1, valueProp, trustBullets, trustLogos = TRUST_LOGOS, image, imageAlt, defaultProjectType }: Props) {
  return (
    <>
    <section className="lead-hero">
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        fetchPriority="high"
        sizes="100vw"
        className="lead-hero-photo"
      />
      <div className="lead-hero-overlay" aria-hidden="true" />

      <div className="container lead-hero-grid">
        <div className="lead-hero-text">
          <h1 className="lead-hero-h1">{h1}</h1>
          <p className="lead-hero-value">{valueProp}</p>

          <div className="lead-hero-cta">
            <a href={`tel:${SITE.phoneRaw}`} className="btn btn-primary btn-lg">
              <PhoneIcon size={18} /> Call {SITE.phone}
            </a>
          </div>

          {trustBullets && trustBullets.length > 0 && (
            <ul className="lead-hero-trust">
              {trustBullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          )}
        </div>

        <div className="lead-hero-form-wrap" id="quote-form">
          <EstimateForm formId="lead_form_hero" defaultProjectType={defaultProjectType} />
        </div>
      </div>
    </section>
    {trustLogos.length > 0 && <TrustMarquee logos={trustLogos} />}
    </>
  );
}
