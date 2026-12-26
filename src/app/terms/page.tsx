import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { TopBar } from "@/components/TopBar";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Terms & Conditions — CH & SR LLP",
  description:
    "Terms and Conditions, Bar Council of India compliance notice, and directory usage policies for CH & SR LLP.",
};

const SECTIONS = [
  {
    num: "01",
    title: "Bar Council of India (BCI) Compliance & No Solicitation",
    body: [
      "In compliance with the rules of the Bar Council of India (including Rule 36, Section IV, Chapter II, Part VI of the Bar Council of India Rules), advocates and law firms in India are prohibited from soliciting work or advertising.",
      "By accessing this Platform, you acknowledge and confirm that you are seeking information about CH & SR LLP and publicly listed advocates of your own accord and volition. Nothing on this Platform constitutes an advertisement, personal communication, solicitation, invitation, or inducement of any sort to engage any advocate or law firm.",
    ],
  },
  {
    num: "02",
    title: "No Attorney-Client Relationship & No Legal Advice",
    body: [
      "All content, advocate listings, court details, and translations provided on the Platform are for general informational purposes only and do not constitute legal advice.",
      "Viewing advocate profiles, using the proximity radar, or submitting a consultation request (when available) does not create an attorney-client relationship between you and CH & SR LLP or any listed advocate. You should always seek independent legal counsel from a qualified, duly enrolled advocate before acting on any information.",
    ],
  },
  {
    num: "03",
    title: "Public Roll Data & Accuracy of Listings",
    body: [
      "Advocate listings displayed on the Platform (including names, Bar Council enrolment numbers, court tiers, benches, and years of practice) are compiled from publicly available High Court rolls, State Bar Council notifications, and official public records.",
      "While CH & SR LLP strives to keep directory records accurate and up to date, we do not guarantee the completeness, current standing, availability, or accuracy of any third-party advocate's profile. Any advocate whose publicly sourced details appear on the Platform may request an update, correction, or removal of their listing through our official contact channel once published.",
    ],
  },
  {
    num: "04",
    title: "Location Access & Proximity Radar",
    body: [
      "To use the live radar and view nearby advocates on /lawyers, the Platform may request access to your device's GPS/location services.",
      "Location coordinates are processed locally in your browser solely to calculate approximate straight-line distances (km) and identify your state or jurisdiction. We do not sell your real-time location data. Distance measurements displayed on the Platform are approximate and based on city, district, or court-seat coordinates rather than exact street addresses.",
    ],
  },
  {
    num: "05",
    title: "Multilingual Translations",
    body: [
      "The Platform offers interface translations across multiple Indian languages for accessibility. In the event of any discrepancy, ambiguity, or conflict between a translated version and the English version of these Terms or any directory entry, the English version shall prevail.",
    ],
  },
  {
    num: "06",
    title: "Consultation Requests & Third-Party Engagements",
    body: [
      "Where consultation booking or direct contact features are enabled, CH & SR LLP acts solely as an informational facilitator and is not a party to any fee arrangement, retainer, or legal representation agreement between you and an independent advocate.",
      "CH & SR LLP does not charge referral fees, commissions, or fee-sharing percentages from advocates listed in the public directory.",
    ],
  },
  {
    num: "07",
    title: "Acceptable Use",
    body: [
      "You agree not to scrape, harvest, or bulk-download advocate contact details, enrolment numbers, or directory datasets using automated bots or scripts; attempt to gain unauthorized access to restricted administrative routes, backend systems, or hosting infrastructure; or use the Platform for any unlawful, fraudulent, defamatory, or harassing purpose.",
    ],
  },
  {
    num: "08",
    title: "Intellectual Property",
    body: [
      "All original design elements, branding, logos (CH & SR LLP), radar interface components, source code, and compiled editorial structure on this Platform are the intellectual property of CH & SR LLP, unless otherwise attributed to public court records. Unauthorized reproduction or redistribution is prohibited.",
    ],
  },
  {
    num: "09",
    title: "Limitation of Liability",
    body: [
      "To the maximum extent permitted by applicable Indian law, CH & SR LLP, its partners, and contributors shall not be liable for any direct, indirect, incidental, consequential, or special damages arising out of your use of or inability to use the Platform, reliance on any advocate listing, distance estimate, or court information, or any interaction, dispute, or engagement between you and a third-party advocate.",
    ],
  },
  {
    num: "10",
    title: "Modifications to Terms",
    body: [
      "CH & SR LLP reserves the right to modify or update these Terms at any time without prior notice. Continued use of the Platform after changes are posted constitutes acceptance of the revised Terms.",
    ],
  },
  {
    num: "11",
    title: "Governing Law & Jurisdiction",
    body: [
      "These Terms shall be governed by and construed in accordance with the laws of India. Any disputes arising out of or in connection with these Terms or your use of the Platform shall be subject to the exclusive jurisdiction of the competent courts in India.",
    ],
  },
];

export default function TermsPage() {
  return (
    <div id="top">
      <TopBar />
      <Navbar />

      <main className="relative min-h-[80vh] overflow-hidden">
        <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="vignette pointer-events-none absolute inset-0" aria-hidden="true" />

        <div className="relative mx-auto max-w-4xl px-6 py-12 sm:py-16">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-white/70 transition-colors hover:text-white"
            >
              <ArrowLeft size={13} strokeWidth={1.5} />
              Back to Home
            </Link>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/50">
              LAST UPDATED • DECEMBER 26, 2026
            </span>
          </div>

          <p className="label-mono mb-3">LEGAL &amp; COMPLIANCE</p>
          <h1 className="display text-4xl leading-tight sm:text-6xl">
            Terms &amp; Conditions
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ash sm:text-base">
            By accessing or using CH &amp; SR LLP (the &ldquo;Platform&rdquo;), you agree to be
            bound by these Terms and Conditions. If you do not agree with any part of these Terms,
            please discontinue use of the Platform immediately.
          </p>

          <div className="mt-10 space-y-6">
            {SECTIONS.map((sec) => (
              <section
                key={sec.num}
                className="glass rounded-2xl border border-white/15 p-6 sm:p-8"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/50">
                  SECTION {sec.num}
                </p>
                <h2 className="display mt-2 text-2xl leading-snug text-white">
                  {sec.title}
                </h2>
                <div className="mt-3 space-y-3 text-sm leading-relaxed text-ash">
                  {sec.body.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              </section>
            ))}

            <section className="glass rounded-2xl border border-white/25 p-6 sm:p-8">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/50">
                SECTION 12
              </p>
              <h2 className="display mt-2 text-2xl leading-snug text-white">
                Contact &amp; Grievance Officer
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ash">
                For questions regarding these Terms, data corrections, or listing removal requests:
              </p>

              <dl className="mt-5 grid gap-4 border-t border-hairline pt-5 sm:grid-cols-2">
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/50">
                    Entity
                  </dt>
                  <dd className="mt-1 text-sm text-white">CH &amp; SR LLP</dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/50">
                    Official Email
                  </dt>
                  <dd className="mt-1 font-mono text-xs uppercase tracking-[0.12em] text-ash">
                    Will be updated soon
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/50">
                    Official Phone
                  </dt>
                  <dd className="mt-1 font-mono text-xs uppercase tracking-[0.12em] text-ash">
                    Will be updated soon
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/50">
                    Registered Office Address
                  </dt>
                  <dd className="mt-1 font-mono text-xs uppercase tracking-[0.12em] text-ash">
                    Will be updated soon
                  </dd>
                </div>
              </dl>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
