import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { bookingLinkProps, mailtoHref } from "@/lib/contact";
import {
  audiences,
  cadence,
  inclusions,
  noteBars,
  noteDataAsOf,
  paymentLine,
  priceLine,
  seatsLine,
  services,
  type Inclusion,
} from "@/lib/openFinanceSubscription";
import { pageMetadata, siteOrigin } from "@/lib/seo";
import styles from "./subscription.module.css";

// Unlisted while the offer is a draft: shared by link, kept out of search, the
// sitemap (absent from lib/routes.ts routes), the Markdown twins and every menu.

const path = "/open-finance/subscription";
const title = "Open Finance subscription";
const description =
  "UAE Open Finance, kept current for your team: prototypes and decks, skills for Claude, a monthly note and a quarterly briefing, per institution per year.";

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

function Picture({ id }: { id: Inclusion["id"] }) {
  switch (id) {
    case "library":
      return (
        <div className={`${styles.pic} ${styles.picLibrary}`} aria-hidden="true">
          <span className={styles.phone} />
          <span className={`${styles.phone} ${styles.phoneBack}`} />
          <span className={styles.deck}><i /><b /><u /></span>
          <span className={styles.count}>Growing</span>
        </div>
      );
    case "skills":
      return (
        <div className={`${styles.pic} ${styles.picSkills}`} aria-hidden="true">
          <pre>{"open-finance-uae       "}<span className={styles.update}>update ready</span>{"\nopen-finance-uiux      "}<span className={styles.current}>current</span>{"\nuae-bank-risk-reviewer "}<span className={styles.current}>current</span>{"\nnpa-uae                "}<span className={styles.current}>current</span>{"\nislamic-banking-uae    "}<span className={styles.current}>current</span></pre>
        </div>
      );
    case "note":
      return (
        <div className={`${styles.pic} ${styles.picNote}`}>
          <div className={styles.noteCard}>
            <p>Major banks live, by journey type</p>
            <ul>
              {noteBars.map((bar) => (
                <li key={bar.name}>
                  <span>{bar.name}</span>
                  <span className={styles.track} aria-hidden="true">
                    <i className={bar.focus ? styles.barFocus : undefined} style={{ width: `${(bar.banks / 9) * 100}%` }} />
                  </span>
                  <span className={styles.value}>{bar.banks} of 9</span>
                </li>
              ))}
            </ul>
            <small>Nebras public metrics, data to {noteDataAsOf}</small>
          </div>
        </div>
      );
    case "explorer":
      return (
        <div className={`${styles.pic} ${styles.picExplorer}`} aria-hidden="true">
          <svg viewBox="0 0 300 130" preserveAspectRatio="none">
            <line x1="20" y1="112" x2="290" y2="112" />
            <line x1="20" y1="10" x2="20" y2="112" />
            <rect x="230" y="22" width="9" height="9" /><rect x="246" y="40" width="9" height="9" />
            <rect x="214" y="56" width="9" height="9" /><rect x="120" y="70" width="9" height="9" />
            <rect x="88" y="86" width="9" height="9" /><rect x="160" y="34" width="9" height="9" />
            <rect className={styles.diamond} x="52" y="30" width="10" height="10" transform="rotate(45 57 35)" />
          </svg>
          <span className={styles.axisY}>value</span>
          <span className={styles.axisX}>banks live</span>
          <span className={styles.open}>open space</span>
        </div>
      );
    case "backoffice":
      return (
        <div className={`${styles.pic} ${styles.picBackoffice}`} aria-hidden="true">
          <div className={styles.table}>
            <span>Consent</span><span>Status</span><span />
            <span>CNS-0142</span><span>Authorised</span><b className={styles.ok}>OK</b>
            <span>CNS-0143</span><span>Revoked</span><b>Closed</b>
            <span>DSP-0021</span><span>Dispute open</span><b className={styles.due}>Due 2d</b>
          </div>
        </div>
      );
    case "briefing":
      return (
        <div className={`${styles.pic} ${styles.picBriefing}`} aria-hidden="true">
          <div className={styles.quarters}>
            {["Q1", "Q2", "Q3", "Q4"].map((q, i) => (
              <span key={q} className={i === 0 ? styles.quarterOn : undefined}>{q}<b>1 hr</b></span>
            ))}
          </div>
          <span className={styles.leave}>You leave with three priorities</span>
        </div>
      );
  }
}

export default function OpenFinanceSubscriptionPage() {
  return (
    <main className={styles.shell} id="problem" tabIndex={-1}>
      <JsonLd node={structuredData} />
      <SiteHeader
        active="what"
        breadcrumbs={[
          { href: "/", label: "Advisory" },
          { href: "/open-finance", label: "Open Finance" },
          { label: "Subscription" },
        ]}
      />

      <p className={styles.banner}>
        Draft offer · shared by link
        <span>Not yet on sale. Prices and terms are being set.</span>
      </p>

      <section className={`${styles.band} ${styles.hero}`} aria-labelledby="sub-title">
        <div>
          <p className={styles.eyebrow}>Open Finance · Subscription</p>
          <h1 id="sub-title">UAE Open Finance, <em>kept current</em> for your team</h1>
          <p className={styles.lede}>
            Show your board a working Open Finance journey. A growing library of
            clickable prototypes and decks, the skills your team uses with Claude, and a monthly
            note on what changed in the Standards and how many of the major banks are live.
          </p>
        </div>
        <aside className={styles.price} aria-labelledby="price-title">
          <p className={styles.label}>Per institution, per year</p>
          <h2 id="price-title">{priceLine()}</h2>
          <p>{seatsLine()}</p>
          <p>For {audiences.join(", ").replace(/, ([^,]*)$/, " and $1").toLowerCase()}. Your people sign in to the MiddleLeap lab with a one-time code sent to their work email.</p>
          <div className={styles.actions}>
            <a className={styles.primaryAction} {...bookingLinkProps}>
              Book the free review<span className={styles.srOnly}> (opens in a new tab)</span>
            </a>
            <a className={styles.secondaryAction} href={mailtoHref("Open Finance subscription: proposal")}>
              Ask for a proposal
            </a>
          </div>
          <p className={styles.small}>
            The free review is 60 minutes on where your Open Finance build stands. You leave with
            three priorities.
          </p>
          <p className={styles.small}>{paymentLine()}</p>
        </aside>
      </section>

      <section className={`${styles.band} ${styles.alt}`} aria-labelledby="glance-title">
        <h2 id="glance-title">What you get, <em>at a glance</em></h2>
        <p className={styles.intro}>Six things for your team, kept current through the year.</p>
        <ul className={styles.tiles}>
          {inclusions.map((item) => (
            <li key={item.id} className={styles.tile}>
              <Picture id={item.id} />
              <div className={styles.caption}>
                <span className={styles.tileLabel}>{item.label}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            </li>
          ))}
        </ul>
        <ol className={styles.cadence} aria-label="When it arrives">
          {cadence.map((step) => (
            <li key={step.when} className={step.focus ? styles.cadenceFocus : undefined}>
              <b>{step.when}</b>
              {step.what}
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.band} aria-labelledby="services-title">
        <h2 id="services-title">Services <em>on top</em></h2>
        <p className={styles.intro}>
          For subscribers, on subscriber terms. Each starts from something already in your library.
        </p>
        <div className={styles.services}>
          {services.map((service) => (
            <article key={service.name}>
              <h3>{service.name}</h3>
              <p>{service.what}</p>
              <p className={styles.length}>{service.length}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={`${styles.band} ${styles.alt} ${styles.free}`} aria-labelledby="free-title">
        <div>
          <h2 id="free-title">What stays <em>free</em></h2>
          <p className={styles.intro}>
            Open Finance OS, the community site MiddleLeap founded, stays free and open: the
            evidence on who runs what, the back-office requirements, the Data Sandbox and the use
            case catalogue. Anyone can ask for an invitation to a sample of the lab: three
            prototypes and the explorer.
          </p>
        </div>
        <div className={styles.actions}>
          <a className={styles.primaryAction} {...bookingLinkProps}>
            Book the free review<span className={styles.srOnly}> (opens in a new tab)</span>
          </a>
        </div>
      </section>

      <p className={`${styles.band} ${styles.disclaimer}`}>
        Draft offer. The banks in the library are fictional and its data is synthetic. Bank counts
        come from the Nebras community hub&apos;s public metrics, data to {noteDataAsOf}. Not
        affiliated with CBUAE, Al Tareq or Nebras. Not legal or regulatory advice.
      </p>

      <SiteFooter />
    </main>
  );
}
