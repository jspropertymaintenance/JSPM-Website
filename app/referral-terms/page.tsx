import type { Metadata } from "next";
import Link from "next/link";
import { ArrowIcon } from "@/components/Icons";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Referral Scheme Terms | JS Property Maintenance",
  description: "Terms and conditions for the JSPM referral scheme.",
  path: "/referral-terms/",
});

const LAST_UPDATED = "03.12.2026";

export default function ReferralTerms() {
  return (
    <>
      <section className="page-hero page-hero--compact">
        <div className="container">
          <Link href="/referrals/" className="back-link">
            <ArrowIcon className="flip" /> Back to referrals
          </Link>
          <h1>JSPM Referral Scheme – Terms and Conditions</h1>
          <p className="lead">
            JS Property Maintenance, trading as JSPM, Teesside. Contact:{" "}
            <a href={site.phoneHref}>{site.phone}</a>
          </p>
          <p className="page-hero__meta">Last updated: {LAST_UPDATED}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="policy__body terms">
            <section className="policy__section">
              <h2>
                <span className="policy__num">1.</span> Who can refer
              </h2>
              <p>
                Anyone aged 18 or over can refer, including clients, agents, friends and family.
                You can&apos;t refer yourself or someone who lives at the same address as you.
              </p>
            </section>

            <section className="policy__section">
              <h2>
                <span className="policy__num">2.</span> Who counts as a referral
              </h2>
              <p>
                A referral must be a client who is new to JSPM. This means they are not a past or
                current client, and they aren&apos;t already in contact with us. When they first
                get in touch, they must tell us who referred them and give that person&apos;s name
                and contact details.
              </p>
            </section>

            <section className="policy__section">
              <h2>
                <span className="policy__num">3.</span> The reward
              </h2>
              <p>
                The reward is a voucher for 10% off the labour on one booking. It doesn&apos;t
                apply to materials. The maximum discount is £200 per voucher. You get one voucher
                for each new client you refer.
              </p>
            </section>

            <section className="policy__section">
              <h2>
                <span className="policy__num">4.</span> When the voucher is earned
              </h2>
              <p>
                The voucher is earned once the referred client&apos;s first job is complete and
                paid in full. Quotes, cancelled jobs and unpaid jobs don&apos;t earn a voucher.
                We&apos;ll send the voucher by email, so the referrer must give us an email
                address.
              </p>
            </section>

            <section className="policy__section">
              <h2>
                <span className="policy__num">5.</span> Using the voucher
              </h2>
              <ul>
                <li>
                  It&apos;s valid for one booking, within 12 months of the date it&apos;s issued.
                  The expiry date will be shown on the voucher.
                </li>
                <li>
                  You must tell us you have a voucher when you book. It can&apos;t be applied after
                  the invoice has been issued.
                </li>
                <li>
                  Only one voucher can be used per booking, and it can&apos;t be combined with any
                  other offer.
                </li>
                <li>It can&apos;t be exchanged for cash.</li>
              </ul>
            </section>

            <section className="policy__section">
              <h2>
                <span className="policy__num">6.</span> Passing it on
              </h2>
              <p>You can pass the voucher on to someone else, but it can only be used once.</p>
            </section>

            <section className="policy__section">
              <h2>
                <span className="policy__num">7.</span> Refunds and misuse
              </h2>
              <p>
                If the referred client&apos;s job is refunded, or we have reason to believe the
                scheme is being misused, we may withdraw or refuse a voucher.
              </p>
            </section>

            <section className="policy__section">
              <h2>
                <span className="policy__num">8.</span> Changes to the scheme
              </h2>
              <p>
                JSPM, acting reasonably, will decide whether a referral qualifies. We may change or
                end the scheme at any time, but vouchers already issued will always be honoured
                until they expire.
              </p>
            </section>

            <section className="policy__section">
              <h2>
                <span className="policy__num">9.</span> Your information
              </h2>
              <p>We&apos;ll only use the referrer&apos;s details to send and manage their voucher.</p>
            </section>

            <p className="terms__footnote">These terms don&apos;t affect your statutory rights.</p>
          </div>
        </div>
      </section>
    </>
  );
}
