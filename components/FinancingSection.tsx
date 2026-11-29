import { ReactNode } from 'react';
import { FINANCING } from '@/lib/pricing';
import EstimateModalLink from '@/components/EstimateModalLink';

// Sunbit financing block shared by the homepage and the carpet page, so the terms, the
// TAB Bank small print, and the CTA stay identical everywhere they appear. Each page passes
// its own heading and opening paragraph (with a call CTA in its first 60 words).
export default function FinancingSection({ heading, cream, children }: { heading: string; cream?: boolean; children: ReactNode }) {
  return (
      <section className={cream ? 'section section-cream' : 'section'} id="financing">
        <div className="container">
          <div className="section-header center">
            <h2>{heading}</h2>
          </div>
          <div style={{ maxWidth: '75ch', margin: '0 auto' }}>
            {children}
            <p>
              Checking takes about 30 seconds with a soft credit check that does not affect your credit score. Sunbit
              reports that around 90% of applicants are approved, with options from 4 interest-free payments to 3 to 24
              month installment plans, depending on project size and eligibility.
            </p>
            <ul className="checklist">
              <li><span><strong>30-second pre-qualification.</strong> Apply from your phone during your estimate, with no hard credit pull.</span></li>
              <li><span><strong>Interest-free option.</strong> Split qualifying projects into 4 payments, or choose 3 to 24 month terms.</span></li>
              <li><span><strong>No application or prepayment fees.</strong> No application, origination, late, or prepayment fees.</span></li>
              <li><span><strong>Covers the whole job.</strong> Carpet, LVP, laminate, stair runners, and subfloor or slab leveling.</span></li>
            </ul>
          </div>
          <div style={{ overflowX: 'auto', maxWidth: 860, margin: '24px auto 0' }}>
            <table className="cost-table">
              <caption className="sr-only">Zelo Flooring financing terms through Sunbit</caption>
              <thead>
                <tr>
                  <th scope="col">Financing Feature</th>
                  <th scope="col">Zelo Flooring via Sunbit</th>
                </tr>
              </thead>
              <tbody>
                <tr><th scope="row">Eligible Project Amount</th><td>${FINANCING.min} to ${FINANCING.max.toLocaleString('en-US')}</td></tr>
                <tr><th scope="row">Payment Plan Options</th><td>4 payments at 0% interest, or 3 to 24 month installment plans</td></tr>
                <tr><th scope="row">Application Speed</th><td>About 30 seconds on your phone or during your estimate</td></tr>
                <tr><th scope="row">Credit Check Impact</th><td>Soft credit check to apply, no impact on your credit score</td></tr>
                <tr><th scope="row">Approval Rate</th><td>About 90% of applicants approved, as reported by Sunbit</td></tr>
                <tr><th scope="row">Extra Lender Fees</th><td>$0 application, origination, late, or prepayment fees</td></tr>
                <tr><th scope="row">Lending Partner</th><td>{FINANCING.lender}</td></tr>
              </tbody>
            </table>
          </div>
          <p style={{ fontSize: '0.8rem', maxWidth: '75ch', margin: '12px auto 0', color: 'var(--gray-600)' }}>
            Financing is subject to approval by {FINANCING.lender}, which determines qualifications and credit terms.
            Down payment required at checkout. Account openings and payment activity are reported to a major credit
            bureau. Cannot be combined with promotional labor discounts.
          </p>
          <div style={{ textAlign: 'center', marginTop: 24 }}>
            {FINANCING.prequalUrl ? (
              <a href={FINANCING.prequalUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ whiteSpace: 'normal' }}>
                Check Your Financing Options in 30 Seconds
              </a>
            ) : (
              <EstimateModalLink className="btn btn-primary" style={{ whiteSpace: 'normal' }}>Check Your Financing Options in 30 Seconds</EstimateModalLink>
            )}
          </div>
        </div>
      </section>
  );
}
