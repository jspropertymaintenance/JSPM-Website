import type { Metadata } from "next";
import Link from "next/link";
import CookieSettingsLink from "@/components/CookieSettingsLink";
import PageHero from "@/components/PageHero";
import { site } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Cookies | JS Property Maintenance",
  description:
    "The cookies the JS Property Maintenance website uses, what they're for, how long they last and how to change your choice.",
  path: "/cookies/",
});

const LAST_UPDATED = "09.12.2026";

export default function Cookies() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Cookies">
        Last updated: {LAST_UPDATED}
      </PageHero>

      <section className="section">
        <div className="container">
          <div className="policy__body terms">
            <p className="policy__intro">
              Cookies are small files saved on your device by websites you visit. We keep cookies
              to a minimum: one essential cookie to remember your choice, and Meta (Facebook)
              cookies only if you accept them.
            </p>

            <section className="policy__section">
              <h2>Essential cookie</h2>
              <p>This cookie is needed for the site to work, so it doesn&apos;t need your consent.</p>
              <table className="policy-table policy-table--3">
                <thead>
                  <tr>
                    <th scope="col">Cookie</th>
                    <th scope="col">What it does</th>
                    <th scope="col">How long it lasts</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td data-label="Cookie">jspm_consent</td>
                    <td data-label="What it does">
                      Remembers whether you accepted or rejected Meta cookies, so we don&apos;t ask
                      you on every page. Set by us.
                    </td>
                    <td data-label="How long it lasts">6 months</td>
                  </tr>
                </tbody>
              </table>
            </section>

            <section className="policy__section">
              <h2>Meta (Facebook) cookies, only if you accept</h2>
              <p>
                If you click <strong>Accept</strong>, we load the Meta Pixel. It helps us measure
                how our Facebook and Instagram ads perform, for example how many people visit our
                site or send us an enquiry after seeing an ad. We don&apos;t send Meta your name,
                email, phone number or address. If you click <strong>Reject</strong>, or don&apos;t
                choose, the Meta Pixel isn&apos;t loaded and none of these cookies are set.
              </p>
              <table className="policy-table policy-table--3">
                <thead>
                  <tr>
                    <th scope="col">Cookie</th>
                    <th scope="col">What it does</th>
                    <th scope="col">How long it lasts</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td data-label="Cookie">_fbp</td>
                    <td data-label="What it does">
                      Lets Meta recognise visits to our site, to measure our ads. Set by Meta, on
                      our website.
                    </td>
                    <td data-label="How long it lasts">About 90 days</td>
                  </tr>
                  <tr>
                    <td data-label="Cookie">_fbc</td>
                    <td data-label="What it does">
                      Records that you arrived by clicking one of our Facebook or Instagram ads.
                      Set by Meta, on our website.
                    </td>
                    <td data-label="How long it lasts">About 90 days</td>
                  </tr>
                  <tr>
                    <td data-label="Cookie">Meta&apos;s own cookies</td>
                    <td data-label="What it does">
                      Cookies Meta sets on its own domains (such as facebook.com), used to measure
                      and deliver ads. Set by Meta.
                    </td>
                    <td data-label="How long it lasts">About 90 days</td>
                  </tr>
                </tbody>
              </table>
              <p className="policy__note">
                If you accept, we also remember which ad campaign brought you to our site (for
                example, from the web address of an ad link) until you close the browser tab, so
                our enquiry forms can tell us which campaign worked. This is stored in your
                browser&apos;s session storage, not in a cookie.
              </p>
              <p>
                Meta uses this information under its own privacy policy. You can find out more at{" "}
                <a href="https://www.facebook.com/privacy/policies/cookies/" target="_blank" rel="noopener noreferrer">
                  facebook.com/privacy/policies/cookies
                </a>
                .
              </p>
            </section>

            <section className="policy__section">
              <h2>Changing your choice</h2>
              <p>
                You can change your mind at any time using the <strong>Cookie settings</strong>{" "}
                link at the bottom of every page, or here: <CookieSettingsLink />. If you switch to
                Reject, we stop the Meta Pixel and delete the _fbp and _fbc cookies from our site.
                You can also delete cookies in your browser settings.
              </p>
            </section>

            <section className="policy__section">
              <h2>Questions</h2>
              <p>
                Email <a href={`mailto:${site.email}`}>{site.email}</a>, or see our{" "}
                <Link href="/privacy/">Privacy policy</Link>.
              </p>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
