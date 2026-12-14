import type { Metadata } from "next";
import { ExternalArrow } from "@/components/ExternalArrow";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { ZoomableShot } from "@/components/ZoomableShot";
import { alTareqLogoSvg, alTareqMarkSvg } from "@/lib/alTareqMarks";
import { bookingLinkProps, contactEmail } from "@/lib/contact";
import { founder } from "@/lib/founder";
import {
  capabilityReach,
  feedbackHref,
  feedbackWhatsAppNumber,
  labAccessHref,
  headlineFigures,
  previewDataAsOf,
  previewReadOn,
  teardown,
  useCases,
} from "@/lib/openFinancePreview";
import { pageMetadata, siteOrigin } from "@/lib/seo";
import styles from "./preview.module.css";

// Unlisted: shared by link for feedback, kept out of search, the sitemap
// (it is deliberately absent from lib/routes.ts), the Markdown twins
// (scripts/build-markdown.mjs skips it) and every navigation menu.
/* Fictional bank marks, from the fictional-institutions brand canvas. */
function MeridianMark() {
  return (
    <svg className={styles.mark} viewBox="0 0 40 40" aria-hidden="true">
      <circle cx="20" cy="20" r="15" fill="none" stroke="currentColor" strokeWidth="3" />
      <path d="M20 5c6 5 6 25 0 30" fill="none" stroke="#00A3C4" strokeWidth="3" />
      <path d="M5 20h30" stroke="currentColor" strokeWidth="2.4" />
    </svg>
  );
}

function LiwaMark() {
  return (
    <svg className={styles.mark} viewBox="0 0 40 40" aria-hidden="true">
      <path d="M20 36V17" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path
        d="M20 17c-4-6-10-7-15-5M20 17c4-6 10-7 15-5M20 17c-2-6-6-10-11-11M20 17c2-6 6-10 11-11M20 17c0-5 0-9 0-12"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

const path = "/open-finance/preview";
const title = "Open Finance, as it actually runs (preview)";
const description =
  "A private preview: what UAE institutions can build on Open Finance this quarter, based on what is live on the platform today.";

export const metadata: Metadata = {
  ...pageMetadata({ title, description, path }),
  robots: { index: false, follow: false, nocache: true },
};

const structuredData = {
  "@type": "WebPage",
  "@id": `${siteOrigin}${path}#page`,
  name: title,
  description,
  url: `${siteOrigin}${path}`,
  inLanguage: "en-GB",
  publisher: { "@id": `${siteOrigin}/#organization` },
};

const readinessClass = {
  live: styles.chipLive,
  check: styles.chipCheck,
  "not-live": styles.chipNo,
} as const;

export default function OpenFinancePreviewPage() {
  const feedback = feedbackHref(contactEmail);
  const feedbackOnWhatsApp = feedbackWhatsAppNumber !== null;
  const labAccess = labAccessHref(contactEmail);

  return (
    <main className={styles.shell} id="problem" tabIndex={-1}>
      <JsonLd node={structuredData} />
      <SiteHeader
        active="what"
        breadcrumbs={[
          { href: "/", label: "Advisory" },
          { href: "/open-finance", label: "Open Finance" },
          { label: "Preview" },
        ]}
      />

      <p className={styles.banner}>
        Private preview · not published
        <span>Shared for feedback with a few people. Bank names in the journeys are fictional and all amounts are samples.</span>
      </p>

      <section className={`${styles.band} ${styles.hero}`} aria-labelledby="preview-title">
        <div>
          <p className={styles.eyebrow}>Open Finance · UAE</p>
          <h1 id="preview-title">Open Finance, <em>as it actually runs</em></h1>
          <p className={styles.lede}>
            What UAE institutions can build this quarter on Open Finance (Al Tareq, under the CBUAE
            Open Finance Regulation), based on what is live on the platform today rather than what
            the standard promises.
          </p>
          <dl className={styles.figures}>
            {headlineFigures.map((figure) => (
              <div key={figure.value}>
                <dt>{figure.value}</dt>
                <dd>{figure.label}</dd>
              </div>
            ))}
          </dl>
          <div className={styles.actions}>
            <a className={styles.primaryAction} href="#feedback">Send feedback</a>
            <a className={styles.secondaryAction} href="#cases">Explore use cases</a>
          </div>
        </div>

        <figure className={styles.chart} aria-labelledby="reach-title">
          <p className={styles.label}>Reality view · data to {previewDataAsOf}</p>
          <h2 id="reach-title" className={styles.chartTitle}>
            Core payments and data run at 8 of 9 banks. Loan data and account opening run at none.
          </h2>
          <ul className={styles.bars}>
            {capabilityReach.map((row) => (
              <li key={row.name}>
                <span className={styles.barName}>{row.name}</span>
                <span className={styles.track} aria-hidden="true">
                  <span
                    className={"focus" in row && row.focus ? styles.barFocus : styles.bar}
                    style={{ width: `${(row.banks / 9) * 100}%` }}
                  />
                </span>
                <span className={styles.barValue}>{row.banks} of 9</span>
              </li>
            ))}
          </ul>
          <figcaption className={styles.note}>
            Banks with each API in use (10 or more successful calls or payments). The nine are the
            eight CBUAE Tier 1 banks plus Wio. Source: Nebras community hub public metrics, data to{" "}
            {previewDataAsOf}.
          </figcaption>
        </figure>
      </section>

      <section className={`${styles.band} ${styles.alt}`} id="cases" aria-labelledby="cases-title">
        <h2 id="cases-title">Use cases, ranked by <em>value you can capture today</em></h2>
        <p className={styles.intro}>
          The order weighs the value to an institution against how much of the capability runs
          today. Each card shows your role in the framework, what you need first and the evidence
          for its readiness. A strong use case on a capability nobody runs is a roadmap item, not a
          launch.
        </p>
        <div className={styles.cards}>
          {useCases.map((useCase) => (
            <article key={useCase.rank} className={useCase.wide ? `${styles.card} ${styles.cardWide}` : styles.card}>
              <span className={`${styles.chip} ${readinessClass[useCase.readiness]}`}>{useCase.readinessLabel}</span>
              <h3><span className={styles.rank}>{useCase.rank}</span> · {useCase.title}</h3>
              <p>{useCase.summary}</p>
              <dl>
                <dt>Value</dt><dd>{useCase.value}</dd>
                <dt>Your role</dt><dd>{useCase.role}</dd>
                <dt>Needs</dt><dd>{useCase.needs}</dd>
              </dl>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.band} aria-labelledby="journeys-title">
        <h2 id="journeys-title">Journey explorer: <em>what customers see</em></h2>
        <p className={styles.intro}>
          Three journeys, shown as stills here and clickable in a walkthrough. The bank is fictional
          (&quot;Meridian&quot;), as is the customer&apos;s other bank (&quot;Liwa&quot;). The
          middle screen follows the layout of the Al Tareq customer experience standard for data
          sharing; the bank&apos;s own screens are illustrative.
        </p>
        <p className={styles.swipe}>Swipe for the other two journeys.</p>
        <div className={styles.phones} role="region" aria-label="Three journey screens" tabIndex={0}>
          <figure className={styles.phone}>
            <div className={styles.device} aria-hidden="true">
              <div className={styles.screen}>
                <div className={styles.mTop}>
                  <div className={styles.status}><span>9:41</span><span>5G</span></div>
                  <div className={styles.appHead}><span className={styles.appLogo}><MeridianMark />Meridian</span><span className={styles.tag}>Concept</span></div>
                </div>
                <div className={styles.appBody}>
                  <span className={styles.small}>Step 3 of 4 · Fund your account</span>
                  <span className={styles.progress}><i /></span>
                  <strong className={styles.appTitle}>Add money from your other bank</strong>
                  <div className={styles.panel}>
                    <div className={styles.small}>From</div>
                    <div className={styles.line}><b>Liwa Bank · Current</b><span>••4821</span></div>
                    <div className={styles.small}>To</div>
                    <div className={styles.line}><b>Meridian Everyday</b><span>••0937</span></div>
                  </div>
                  <div className={styles.amount}>AED 10,000</div>
                  <div className={styles.panel}><span className={styles.ok}>✓ Name check passed (where available)</span><br /><span className={styles.small}>The receiving account belongs to S. Al Mansoori</span></div>
                  <div className={styles.appCta}>Continue to Liwa Bank</div>
                  <span className={`${styles.small} ${styles.centre}`}>You approve the payment in Liwa&apos;s app</span>
                </div>
              </div>
            </div>
            <figcaption><b>Fund on day one</b>A single instant payment from the customer&apos;s other bank, during account opening. Live at 8 of the 9 banks.</figcaption>
          </figure>

          <figure className={styles.phone}>
            <div className={styles.device} aria-hidden="true">
              <div className={`${styles.screen} ${styles.atScreen}`}>
                <div className={styles.status}><span>9:41</span><span>5G</span></div>
                <div className={`${styles.appHead} ${styles.atHead}`}><span className={`${styles.appLogo} ${styles.liwa}`}><LiwaMark />Liwa Bank</span><span className={styles.tag}>Data sharing</span></div>
                <span className={styles.atLogo} dangerouslySetInnerHTML={{ __html: alTareqLogoSvg }} />
                <div className={styles.atSteps}>
                  <div className={styles.atDone}><i>✓</i>Consent</div>
                  <div className={styles.atActive}><i>2</i>Authorize</div>
                  <div><i>3</i>Complete</div>
                </div>
                <div className={styles.atBody}>
                  <p className={styles.atAsk}>Select account(s) to share information with Meridian</p>
                  <div className={styles.atCard}>
                    <div className={styles.atAccount}><i className={styles.atBoxOn} /><div><b>Current account</b><span>IBAN ****4821 · AED 62,910</span></div></div>
                    <div className={styles.atAccount}><i className={styles.atBox} /><div><b>Savings account</b><span>IBAN ****7730 · AED 0</span></div></div>
                  </div>
                  <div className={styles.atCard}>
                    <b className={styles.atCardTitle}>Data to be shared:</b>
                    <div className={styles.atCats}><span>Account information</span><span>Transaction history</span><span>Balances &amp; limits</span><span>Account statements</span><span>Payment instructions</span><span>Account metadata</span></div>
                  </div>
                  <p className={styles.atExpiry}>This authorization will expire on 4 Dec 2027. You can revoke access at any time.</p>
                  <div className={styles.atButtons}>
                    <span className={styles.atCancel}>Cancel</span>
                    <span className={styles.atGo}><span className={styles.atMark} dangerouslySetInnerHTML={{ __html: alTareqMarkSvg }} />Authorize using Al Tareq</span>
                  </div>
                </div>
              </div>
            </div>
            <figcaption><b>See all your money</b>The customer authorises data sharing in their other bank, on the Al Tareq screen. Balances and transactions are in use at 8 of the 9 banks.</figcaption>
          </figure>

          <figure className={styles.phone}>
            <div className={styles.device} aria-hidden="true">
              <div className={styles.screen}>
                <div className={styles.mTop}>
                  <div className={styles.status}><span>9:41</span><span>5G</span></div>
                  <div className={styles.appHead}><span className={styles.appLogo}><MeridianMark />Meridian</span><span className={styles.tag}>Concept</span></div>
                </div>
                <div className={styles.appBody}>
                  <div className={styles.balance}><div className={styles.small}>Total money · Meridian and linked banks</div><div className={styles.big}>AED 84,310</div><div className={styles.small}>Meridian 21,400 · Liwa 62,910</div></div>
                  <div className={`${styles.panel} ${styles.nudge}`}><b>AED 40,000 has sat idle at Liwa for 60 days</b><div className={styles.small}>Moving it to Meridian Saver would earn about AED 1,400 a year.</div></div>
                  <div className={styles.line}><b>Top up automatically</b><span className={styles.small}>Variable payments</span></div>
                  <div className={styles.line}><b>Keep AED 5,000 in current</b><span className={styles.small}>Sweep rule</span></div>
                  <div className={styles.appCta}>Set up the sweep</div>
                  <span className={`${styles.small} ${styles.centre}`}>Uses variable on-demand payments, live at 8 of 9 banks</span>
                </div>
              </div>
            </div>
            <figcaption><b>Sweeps and top-ups</b>Built on variable on-demand payments, not fixed recurring ones, because those barely run yet.</figcaption>
          </figure>
        </div>
      </section>

      <section className={`${styles.band} ${styles.alt}`} aria-labelledby="explorer-title">
        <p className={styles.label}>From the journeys explorer · available in a walkthrough</p>
        <h2 id="explorer-title">Every journey placed by value <em>and by the banks that serve it</em></h2>
        <p className={styles.intro}>
          MiddleLeap&apos;s journeys explorer scores 30-plus journeys against measured bank support
          and the institution&apos;s own readiness, then sets each journey&apos;s phase. These views
          use an illustrative &quot;Example Bank&quot;. In a walkthrough, the same engine runs on
          your institution.
        </p>
        <figure className={styles.shot}>
          <ZoomableShot src="/media/open-finance-preview/shot-matrix.webp" alt="Value and bank-readiness matrix of journeys, with the selected journey's detail panel" width={1600} height={1290} />
          <figcaption>Value against the number of banks that serve every API a journey needs. The highlighted journey is live at 8 of 9 banks.</figcaption>
        </figure>
        <div className={styles.shots}>
          <figure className={styles.shot}>
            <ZoomableShot src="/media/open-finance-preview/shot-clocks.webp" alt="Two clocks: what the banks serve and what the institution can do, and when" width={1600} height={1321} />
            <figcaption>Two clocks: a journey&apos;s phase is the later of market readiness and the institution&apos;s own.</figcaption>
          </figure>
          <figure className={`${styles.shot} ${styles.shotCrop}`}>
            <ZoomableShot src="/media/open-finance-preview/shot-banks.webp" alt="Table of what the nine banks serve, API by API" width={1600} height={2802} />
            <figcaption>What the nine banks actually serve, API by API, from public traffic data. Select an image to see it full size.</figcaption>
          </figure>
        </div>
      </section>

      <section className={styles.band} aria-labelledby="teardown-title">
        <div className={styles.teardownIntro}>
          <p className={styles.label}>Field note · teardown</p>
          <h2 id="teardown-title">What UAE banks <em>shipped</em> recently</h2>
          <p className={styles.intro}>
            A teardown of public launches only, each linked to its source. The method is the same
            one used in paid reviews: what was launched, what it relies on, and what is still open.
          </p>
          <p className={styles.finding}>
            Chat assistants and spending insights are now standard. None of these launches publicly
            describes acting across a customer&apos;s other banks.
          </p>
        </div>
        <div className={styles.tableScroll}>
          <table className={styles.table}>
            <thead>
              <tr><th scope="col">Bank</th><th scope="col">Public launch</th><th scope="col">Relies on</th><th scope="col">Still open</th></tr>
            </thead>
            <tbody>
              {teardown.map((row) => (
                <tr key={row.bank}>
                  <th scope="row">{row.bank}</th>
                  <td>
                    {row.launch} ·{" "}
                    {row.sources.map((source, index) => (
                      <span key={source.href}>
                        {index > 0 && ", "}
                        <a href={source.href} target="_blank" rel="noopener noreferrer">
                          {source.label}<span className={styles.srOnly}> (opens in a new tab)</span>
                        </a>
                      </span>
                    ))}
                  </td>
                  <td>{row.reliesOn}</td>
                  <td>{row.stillOpen}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className={`${styles.band} ${styles.alt}`} aria-labelledby="builder-title">
        <h2 id="builder-title">From use case to <em>clickable prototype</em></h2>
        <p className={styles.intro}>
          Concept, not yet available. Describe a use case and get drafts of what a delivery team
          needs: the API calls, consent wording for your compliance team to approve, the business
          rules and a clickable journey. Every output stays a draft until a person approves it.
        </p>
        <div className={styles.builder}>
          <div className={styles.builderInput}>
            <p className={styles.label}>Use case</p>
            <p className={styles.input}>Let a new retail customer fund their account from another UAE bank during onboarding, with a monthly top-up option.</p>
            <p className={styles.pills}><span>Bank</span><span className={styles.pillOn}>Retail</span><span>LFI + TPP</span></p>
          </div>
          <div>
            <p className={styles.label}>Drafted for review</p>
            <div className={styles.outputs}>
              <div><b>API calls</b><span>Payment consent, single instant payment, variable payment consent for top-ups</span></div>
              <div><b>Consent and approval</b><span>Draft purpose wording, expiry and withdrawal, for compliance sign-off</span></div>
              <div><b>Business rules</b><span>Name check first, amount limits, what happens when a payment fails</span></div>
              <div className={styles.outputNew}><b>Clickable journey</b><span>Four screens, like the journey explorer above</span></div>
            </div>
            <p className={styles.note}>Coming next: Loom Shuttle, MiddleLeap&apos;s tool for taking an approved prototype into governed delivery.</p>
          </div>
        </div>
      </section>

      <section className={`${styles.band} ${styles.feedback}`} id="feedback" aria-labelledby="feedback-title">
        <div>
          <p className={styles.label}>Your feedback</p>
          <h2 id="feedback-title">Three questions, <em>one minute</em></h2>
          <ol className={styles.questions}>
            <li>Would you forward this, and to whom?</li>
            <li>What&apos;s missing?</li>
            <li>What&apos;s wrong or unconvincing?</li>
          </ol>
        </div>
        <div>
          <a className={styles.primaryAction} href={feedback} {...(feedbackOnWhatsApp ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
            {feedbackOnWhatsApp ? "Reply on WhatsApp" : "Reply by email"}
            {feedbackOnWhatsApp && <ExternalArrow />}
          </a>
          <p className={styles.note}>
            The questions are already typed in; answer as briefly as you like. Short answers are fine.
          </p>
          <p className={styles.note}>
            The full journey explorer and clickable use case prototypes, each with a slide deck, are in
            the MiddleLeap lab, by invitation.{" "}
            <a href={labAccess} {...(feedbackOnWhatsApp ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
              {feedbackOnWhatsApp ? "Ask for access on WhatsApp" : "Ask for access by email"}
              {feedbackOnWhatsApp && <span className={styles.srOnly}> (opens in a new tab)</span>}
            </a>
          </p>
          <p className={styles.note}>
            Want this for your institution? The Open Finance Readiness &amp; Value Review is a
            complimentary 60-minute working session.{" "}
            <a {...bookingLinkProps}>Book a slot<span className={styles.srOnly}> (opens in a new tab)</span></a>
          </p>
          <p className={styles.note}>
            {founder.name} led Open Finance at ADCB Group through first-bank certification under the
            UAE framework. The data in this view comes from OpenFinance-OS, an open-source community
            project founded by MiddleLeap.
          </p>
        </div>
      </section>

      <p className={`${styles.band} ${styles.disclaimer}`}>
        Preview for feedback. Figures come from public sources read on {previewReadOn} and will be
        re-checked before publication. Journeys, banks and amounts are fictional. Not affiliated with
        CBUAE, Al Tareq or Nebras. Not legal or regulatory advice.
      </p>

      <SiteFooter />
    </main>
  );
}
