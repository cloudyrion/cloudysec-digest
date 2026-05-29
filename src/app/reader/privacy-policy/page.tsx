import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — The CloudySec Digest",
  description:
    "Privacy notice (Datenschutzerklärung) for The CloudySec Digest. What we process, why, on what legal basis, and your rights under the GDPR.",
};

const LAST_UPDATED = "28 April 2026";

export default function PrivacyPolicyPage() {
  return (
    <article className="animate-fade-in max-w-[680px] mx-auto">
      {/* Breadcrumb */}
      <div className="mb-8 flex items-center gap-3">
        <Link
          href="/reader"
          className="smallcaps-tight text-[10px] text-[var(--color-muted)] hover:text-[var(--color-ink-red)]"
        >
          ← Front Page
        </Link>
      </div>

      {/* Page header */}
      <header className="text-center pb-10 rule-bottom-strong">
        <div className="flex items-center justify-center gap-3 mb-5">
          <span className="block h-[1px] w-12 bg-[var(--color-ink-red)] shrink-0" aria-hidden />
          <span className="smallcaps text-[11px] text-[var(--color-ink-red)]">
            The Colophon
          </span>
          <span className="block h-[1px] w-12 bg-[var(--color-ink-red)] shrink-0" aria-hidden />
        </div>
        <h1
          className="display-xl text-[var(--color-text-strong)] mb-3 max-w-[18ch] mx-auto"
          style={{ fontWeight: 700 }}
        >
          Privacy Policy
        </h1>
        <p
          className="body-serif italic text-[var(--color-muted)]"
          style={{ fontStyle: "italic", fontSize: "1.05rem" }}
        >
          Datenschutzerklärung, in keeping with Art. 13 GDPR.
        </p>
        <p className="smallcaps-tight text-[10px] text-[var(--color-muted)] mt-3 tnum">
          Last updated {LAST_UPDATED}
        </p>
      </header>

      {/* Plain-language intro */}
      <Section title="In short">
        <p className="body-serif text-[var(--color-text)] dropcap">
          The CloudySec Digest is a static publication. We do not run ads, do
          not use third-party analytics, do not track you across websites, do
          not set marketing cookies, and do not require you to register or
          submit any data to read it. The only personal data we process is
          what your browser unavoidably sends when it requests a page (your
          IP address, user-agent, and the page you asked for), plus a small
          preference (theme and reading desk) that your browser keeps in its
          own local storage.
        </p>
      </Section>

      {/* Controller */}
      <Section title="The controller">
        <p className="body-serif text-[var(--color-text)]">
          The party responsible for the data described below
          (&ldquo;controller&rdquo; under Art. 4(7) GDPR) is:
        </p>
        <address className="mt-4 not-italic body-serif text-[var(--color-text-strong)] leading-relaxed">
          <strong className="font-semibold">CLOUDYRION GmbH</strong><br />
          Kesselstraße 3<br />
          40221 Düsseldorf, Germany<br />
          <span className="text-[var(--color-text)]">
            E-mail:{" "}
            <a
              href="mailto:info@cloudyrion.com"
              className="hover:text-[var(--color-ink-red)] hover:underline underline-offset-4"
            >
              info@cloudyrion.com
            </a>
            <br />
            Telephone:{" "}
            <a
              href="tel:+4921194251211"
              className="hover:text-[var(--color-ink-red)] hover:underline underline-offset-4"
            >
              +49 (0)211 94251211
            </a>
          </span>
        </address>
        <p className="body-serif text-sm text-[var(--color-muted)] mt-3 italic">
          For full company details, see the{" "}
          <Link
            href="/reader/legal-notice"
            className="text-[var(--color-ink-red)] hover:underline underline-offset-4"
          >
            Legal Notice
          </Link>
          .
        </p>
      </Section>

      {/* What we process */}
      <Section title="What we process">
        <Dl>
          <Row label="Server access logs">
            Each time your browser requests a page, our hosting provider
            records the IP address, the user-agent string, the requested URL,
            the HTTP status, the timestamp, and the referrer (if any). This
            is standard for any web server and is necessary for security,
            abuse prevention, and reliability.
          </Row>
          <Row label="Reading preferences">
            Your chosen colour theme (light or dark) and your selected
            reading desk are stored in your browser&rsquo;s{" "}
            <span className="code-inline">localStorage</span>. These values
            never leave your device and are visible only to your browser when
            it loads our site.
          </Row>
        </Dl>

        <p className="body-serif text-sm text-[var(--color-muted)] mt-5 italic">
          Search queries are evaluated entirely in your browser against a
          locally-loaded index. They are not transmitted to us.
        </p>
      </Section>

      {/* What we do NOT process */}
      <Section title="What we do not process">
        <ul className="body-serif text-[var(--color-text)] space-y-2 list-disc pl-5 marker:text-[var(--color-ink-red)]">
          <li>Analytics or audience-measurement cookies of any kind.</li>
          <li>Marketing or advertising cookies.</li>
          <li>Cross-site tracking pixels.</li>
          <li>Account registrations, sign-ups, or contact-form submissions
              (no such forms exist on this site).</li>
          <li>Newsletter subscription data on this domain.</li>
          <li>Behavioural profiles or automated decisions about you (Art. 22 GDPR).</li>
          <li>Article-level engagement (likes, votes, comments) — the
              feedback feature has been removed.</li>
        </ul>
      </Section>

      {/* Legal basis */}
      <Section title="Legal basis">
        <Dl>
          <Row label="Server access logs">
            Art. 6(1)(f) GDPR — our legitimate interest in providing a secure
            and reliably operating website. The interest is balanced against
            your interests by retaining the logs only for a short period and
            never using them for marketing or profiling.
          </Row>
          <Row label="Reading preferences">
            §25(2) Nr. 2 TTDSG — the storage is strictly necessary to
            deliver the service you explicitly requested (your selected
            theme and desk preferences). No consent is required for this
            kind of functional storage; you may delete it at any time via
            your browser settings.
          </Row>
        </Dl>
      </Section>

      {/* Processors and transfers */}
      <Section title="Processors and international transfers">
        <Dl>
          <Row label="Hosting (Vercel Inc.)">
            This site is delivered through{" "}
            <a
              href="https://vercel.com/legal/privacy-policy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--color-ink-red)] hover:underline underline-offset-4"
            >
              Vercel Inc.
            </a>{" "}
            (United States), which acts as our processor under Art. 28 GDPR.
            Transfers to the United States are covered by the EU-US Data
            Privacy Framework (adequacy decision of 10 July 2023) and, where
            applicable, by Standard Contractual Clauses.
          </Row>
          <Row label="Typefaces">
            The fonts used on this site (Fraunces, Source Serif 4, IBM Plex
            Sans, IBM Plex Mono) are downloaded at build time and served
            from the same origin as the site itself. Your browser does not
            contact Google or any third party to fetch the fonts at runtime.
          </Row>
        </Dl>
        <p className="body-serif italic text-sm text-[var(--color-muted)] mt-4" style={{ fontStyle: "italic" }}>
          We do not share your data with any third party other than the
          processor named above.
        </p>
      </Section>

      {/* Retention */}
      <Section title="Retention">
        <Dl>
          <Row label="Server access logs">
            Retained for up to 30 days by the hosting provider, then
            deleted. We do not export, copy, or retain logs ourselves
            beyond troubleshooting periods.
          </Row>
          <Row label="Reading preferences">
            Persist in your browser&rsquo;s local storage until you clear
            them via your browser settings or by clearing site data.
          </Row>
        </Dl>
      </Section>

      {/* External links */}
      <Section title="External links">
        <p className="body-serif text-[var(--color-text)]">
          Each article in this publication links out to its original
          publisher (BleepingComputer, The Hacker News, etc.). Once you
          follow such a link, the destination site&rsquo;s privacy policy
          governs that visit, not ours. We do not pre-fetch external pages
          on your behalf.
        </p>
      </Section>

      {/* Your rights */}
      <Section title="Your rights">
        <p className="body-serif text-[var(--color-text)] mb-3">
          You may exercise the following rights under the GDPR free of
          charge by contacting us at{" "}
          <a
            href="mailto:info@cloudyrion.com"
            className="text-[var(--color-ink-red)] hover:underline underline-offset-4"
          >
            info@cloudyrion.com
          </a>
          :
        </p>
        <ul className="body-serif text-[var(--color-text)] space-y-1.5 list-disc pl-5 marker:text-[var(--color-ink-red)]">
          <li><strong>Access</strong> (Art. 15) — confirmation of whether we
              process data about you, and a copy of it.</li>
          <li><strong>Rectification</strong> (Art. 16) — correction of
              inaccurate data.</li>
          <li><strong>Erasure</strong> (Art. 17) — deletion of your data
              where the lawful basis no longer applies.</li>
          <li><strong>Restriction</strong> (Art. 18) — limit processing in
              certain cases.</li>
          <li><strong>Data portability</strong> (Art. 20) — receive data you
              provided in a machine-readable format.</li>
          <li><strong>Objection</strong> (Art. 21) — object to processing
              based on legitimate interests, including the access logs above.</li>
        </ul>
        <p className="body-serif italic text-sm text-[var(--color-muted)] mt-4" style={{ fontStyle: "italic" }}>
          Given the minimal nature of the data processed, an access request
          for this site will typically return only your IP address from the
          previous 30 days of hosting logs (if still retained).
        </p>
      </Section>

      {/* Supervisory authority */}
      <Section title="Right to lodge a complaint">
        <p className="body-serif text-[var(--color-text)]">
          You have the right to lodge a complaint with a data-protection
          supervisory authority under Art. 77 GDPR. The supervisory
          authority for our establishment is:
        </p>
        <address className="mt-4 not-italic body-serif text-[var(--color-text-strong)] leading-relaxed">
          <strong className="font-semibold">
            Landesbeauftragte für Datenschutz und Informationsfreiheit
            Nordrhein-Westfalen (LDI&nbsp;NRW)
          </strong>
          <br />
          Kavalleriestraße 2–4
          <br />
          40213 Düsseldorf, Germany
          <br />
          <span className="text-[var(--color-text)]">
            Web:{" "}
            <a
              href="https://www.ldi.nrw.de"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--color-ink-red)] hover:underline underline-offset-4"
            >
              ldi.nrw.de ↗
            </a>
            <br />
            E-mail:{" "}
            <a
              href="mailto:poststelle@ldi.nrw.de"
              className="hover:text-[var(--color-ink-red)] hover:underline underline-offset-4"
            >
              poststelle@ldi.nrw.de
            </a>
          </span>
        </address>
      </Section>

      {/* Changes */}
      <Section title="Changes to this notice">
        <p className="body-serif text-[var(--color-text)]">
          If we materially change how this site processes data — for
          example, by introducing a newsletter signup or analytics — we
          will update this page and bump the date at the top. Past versions
          are available in the public version history of this site&rsquo;s
          source repository.
        </p>
      </Section>

      {/* Closing */}
      <div className="mt-16 pt-6 rule-strong text-center">
        <div className="ornament smallcaps mb-3">
          <span>End of notice</span>
        </div>
        <Link
          href="/reader"
          className="smallcaps-tight text-[10px] text-[var(--color-ink-red)] hover:underline underline-offset-4"
        >
          ← Return to the Front Page
        </Link>
      </div>
    </article>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <div className="rule-bottom-strong pb-1 mb-4">
        <h2 className="smallcaps text-[11px] text-[var(--color-ink-red)]">
          {title}
        </h2>
      </div>
      {children}
    </section>
  );
}

function Dl({ children }: { children: React.ReactNode }) {
  return <dl className="space-y-4">{children}</dl>;
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-1 sm:gap-6 items-baseline">
      <dt className="smallcaps-tight text-[10px] text-[var(--color-muted)]">
        {label}
      </dt>
      <dd className="body-serif text-[var(--color-text)]">{children}</dd>
    </div>
  );
}
