import type { Metadata } from "next";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import PageHero from "@/components/PageHero";
import { ArrowIcon, CheckIcon } from "@/components/Icons";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Referral Programme | JS Property Maintenance",
  description:
    "Know someone who needs work doing? Refer them to JSPM and get 10% off the labour on your next booking.",
  path: "/referrals/",
});

const steps = [
  {
    title: "Tell them about JSPM",
    text: "Anyone can refer: clients, agents, friends or family.",
  },
  {
    title: "They mention you",
    text: "They mention your name and contact details when they first get in touch.",
  },
  {
    title: "You get a voucher",
    text: "Once their first job is complete and paid in full, we'll email you a voucher.",
  },
];

const conditions = [
  "Valid for one booking, within 12 months of the date it's issued",
  "One voucher per new client referred: refer two, get two vouchers",
  "Only one voucher per booking, and you must mention it when you book",
  "Referrals must be new clients to JSPM",
];

export default function Referrals() {
  return (
    <>
      <PageHero eyebrow="Referral programme" title="Know someone who needs us? Earn 10%">
        Know someone who needs work doing? Refer them to JSPM and get 10% off the labour on
        your next booking.
      </PageHero>

      <section className="section" id="how-it-works">
        <div className="container">
          <div className="section-head">
            <h2>How it works</h2>
          </div>
          <ol className="steps">
            {steps.map((s, i) => (
              <li className="card" key={s.title}>
                <span className="card__num">STEP {String(i + 1).padStart(2, "0")}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <div className="referral">
            <div className="referral__reward">
              <span className="eyebrow">The reward</span>
              <p className="referral__big">10% off</p>
              <p className="referral__text">the labour on one booking.</p>
            </div>
            <div>
              <h2 className="referral__heading">Key conditions</h2>
              <ul className="tick-list">
                {conditions.map((c) => (
                  <li key={c}>
                    <CheckIcon /> {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="referral__terms">
            <Link href="/referral-terms/">
              Terms apply <ArrowIcon />
            </Link>
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
