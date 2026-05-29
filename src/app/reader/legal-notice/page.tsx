import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Legal Notice — The CloudySec Digest",
  description:
    "Imprint and legal notice for The CloudySec Digest, published by CLOUDYRION GmbH (Düsseldorf, Germany). Required disclosure under §5 TMG and §55 II RStV.",
};

export default function LegalNoticePage() {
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
          Legal Notice
        </h1>
        <p
          className="body-serif italic text-[var(--color-muted)]"
          style={{ fontStyle: "italic", fontSize: "1.05rem" }}
        >
          Impressum, in keeping with §5 TMG and §55 II RStV.
        </p>
      </header>

      {/* Publisher */}
      <Section title="The Publisher">
        <p className="body-serif text-[var(--color-text)]">
          This publication is produced and operated by:
        </p>
        <address className="mt-4 not-italic body-serif text-[var(--color-text-strong)] leading-relaxed">
          <strong className="font-semibold">CLOUDYRION Gesellschaft mit beschränkter Haftung</strong><br />
          Kesselstraße 3<br />
          40221 Düsseldorf<br />
          Germany
        </address>
      </Section>

      {/* Management */}
      <Section title="Management">
        <Dl>
          <Row label="Authorised managing director">Okay Güler</Row>
          <Row label="Content responsible (§55 II RStV)">Okay Güler</Row>
        </Dl>
      </Section>

      {/* Contact */}
      <Section title="Contact">
        <Dl>
          <Row label="Telephone">
            <a
              href="tel:+4921194251211"
              className="hover:text-[var(--color-ink-red)] hover:underline underline-offset-4"
            >
              +49 (0)211 94251211
            </a>
          </Row>
          <Row label="E-mail">
            <a
              href="mailto:info@cloudyrion.com"
              className="hover:text-[var(--color-ink-red)] hover:underline underline-offset-4"
            >
              info@cloudyrion.com
            </a>
          </Row>
        </Dl>
      </Section>

      {/* Register */}
      <Section title="Commercial register">
        <Dl>
          <Row label="Court of registration">District Court of Düsseldorf</Row>
          <Row label="Registration number">HRB 89417</Row>
          <Row label="VAT identification (USt-IdNr.)">DE 330163206</Row>
        </Dl>
      </Section>

      {/* Consumer Dispute Resolution */}
      <Section title="Consumer dispute resolution">
        <p className="body-serif text-[var(--color-text)]">
          The European Commission provides a platform for online dispute resolution
          (ODR), available at{" "}
          <a
            href="https://ec.europa.eu/consumers/odr/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--color-ink-red)] hover:underline underline-offset-4"
          >
            ec.europa.eu/consumers/odr ↗
          </a>
          . Consumers may use that platform to submit a complaint for the
          out-of-court settlement of disputes with an online retailer.
        </p>
        <p className="body-serif italic text-[var(--color-muted)] mt-4" style={{ fontStyle: "italic" }}>
          CLOUDYRION GmbH is neither willing nor obliged to participate in dispute
          resolution proceedings before a consumer arbitration board.
        </p>
      </Section>

      {/* About */}
      <Section title="About CLOUDYRION">
        <p className="body-serif text-[var(--color-text)] dropcap">
          CLOUDYRION combines IT security with a culture of security to empower
          your projects. Together, we develop secure architectures, processes,
          and solutions that support your cloud strategy and your organisational
          culture.
        </p>
      </Section>

      {/* Closing colophon */}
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
  return <dl className="space-y-3">{children}</dl>;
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
