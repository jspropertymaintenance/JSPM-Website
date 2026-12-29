import type { Metadata } from "next";
import ContactDetails from "@/components/ContactDetails";
import { ArrowIcon, CheckIcon } from "@/components/Icons";
import PageHero from "@/components/PageHero";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Work With Us | Subcontractor Trades | JS Property Maintenance",
  description:
    "Qualified trades across Teesside and the North East: register your interest in joining JS Property Maintenance's subcontractor network.",
  path: "/work-with-us/",
});

// Trades register their interest in the JSPM business app.
const JOIN_URL = "https://jspm-os.netlify.app/join";

const steps = [
  { title: "Send a quick enquiry", text: "It takes about a minute." },
  {
    title: "Complete your setup",
    text: "If we'd like to work with you, we send a private link to complete your setup.",
  },
  { title: "Get approved", text: "We check your documents and confirm when you're approved." },
];

const setupNeeds = [
  "Public liability insurance (at least £1,000,000)",
  "Photo ID and proof of your right to work in the UK",
  "Your UTR and CIS details",
  "Gas Safe or electrical registration, if it applies to your work",
  "Employers' liability insurance, if you employ anyone",
];

function RegisterButton() {
  return (
    <a href={JOIN_URL} className="btn btn--solid">
      Register your interest <ArrowIcon />
    </a>
  );
}

export default function Page() {
  return (
    <>
      <PageHero eyebrow="For trades" title="Work with us" actions={<RegisterButton />}>
        We&apos;re always looking for reliable, qualified tradespeople across Teesside and the
        North East. Register your interest with a quick enquiry, and we&apos;ll be in touch.
      </PageHero>
      <section className="section">
        <div className="container apply__layout">
          <div className="join">
            <h2>How it works</h2>
            <ol className="steps">
              {steps.map((s, i) => (
                <li className="card" key={s.title}>
                  <span className="card__num">STEP {String(i + 1).padStart(2, "0")}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>

            <div className="card join__needs">
              <h2>What you&apos;ll need for setup</h2>
              <ul className="tick-list">
                {setupNeeds.map((n) => (
                  <li key={n}>
                    <CheckIcon /> {n}
                  </li>
                ))}
              </ul>
              <p className="join__note">
                No documents or bank details are needed at the enquiry stage.
              </p>
            </div>

            <div className="btn-row">
              <RegisterButton />
            </div>
          </div>
          <aside className="apply__aside">
            <ContactDetails />
          </aside>
        </div>
      </section>
    </>
  );
}
