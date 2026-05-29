import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Takedown — The CloudySec Digest",
  description:
    "Notice-and-takedown procedure for The CloudySec Digest. How rightsholders can request removal or correction of content, and how we respond.",
};

const ACK_SLA_HOURS = 48;
const LAST_UPDATED = "28 April 2026";

export default function TakedownPage() {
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
          Takedown Notice
        </h1>
        <p
          className="body-serif italic text-[var(--color-muted)]"
          style={{ fontStyle: "italic", fontSize: "1.05rem" }}
        >
          A standing channel for rightsholders, sources, and named subjects.
        </p>
        <p className="smallcaps-tight text-[10px] text-[var(--color-muted)] mt-3 tnum">
          Last updated {LAST_UPDATED}
        </p>
      </header>

      {/* In short */}
      <Section title="In short">
        <p className="body-serif text-[var(--color-text)] dropcap">
          The CloudySec Digest is a curated, AI-assisted summary of public
          security reporting. Every story links to its original publisher; we
          do not reproduce articles in full. If you believe a piece on this
          site infringes a copyright you hold, misrepresents your work, or
          contains inaccurate information about you, write to us at{" "}
          <a
            href="mailto:legal@cloudyrion.com"
            className="text-[var(--color-ink-red)] hover:underline underline-offset-4"
          >
            legal@cloudyrion.com
          </a>
          . We acknowledge every notice within {ACK_SLA_HOURS} hours.
        </p>
      </Section>

      {/* Where to write */}
      <Section title="Where to write">
        <Dl>
          <Row label="Copyright / press-publisher claims">
            <a
              href="mailto:legal@cloudyrion.com"
              className="hover:text-[var(--color-ink-red)] hover:underline underline-offset-4"
            >
              legal@cloudyrion.com
            </a>
          </Row>
          <Row label="DMCA-style notices">
            <a
              href="mailto:dmca@cloudyrion.com"
              className="hover:text-[var(--color-ink-red)] hover:underline underline-offset-4"
            >
              dmca@cloudyrion.com
            </a>
          </Row>
          <Row label="Editorial corrections">
            <a
              href="mailto:editor@cloudyrion.com"
              className="hover:text-[var(--color-ink-red)] hover:underline underline-offset-4"
            >
              editor@cloudyrion.com
            </a>
          </Row>
          <Row label="Postal">
            CLOUDYRION GmbH<br />
            Kesselstraße 3<br />
            40221 Düsseldorf, Germany
          </Row>
        </Dl>
      </Section>

      {/* What to include */}
      <Section title="What a notice should include">
        <p className="body-serif text-[var(--color-text)] mb-3">
          To process a request quickly, please include the following. We will
          act on incomplete notices in good faith but a complete one is faster.
        </p>
        <ul className="body-serif text-[var(--color-text)] space-y-2 list-disc pl-5 marker:text-[var(--color-ink-red)]">
          <li>
            The full URL of the page on this site you are writing about (for
            example,{" "}
            <span className="code-inline">
              https://digest.cloudyrion.com/reader/article/&hellip;
            </span>
            ).
          </li>
          <li>
            The capacity in which you are writing — e.g.{" "}
            <em>rightsholder</em>, <em>authorised agent</em>,{" "}
            <em>named subject</em>, or <em>original source</em>.
          </li>
          <li>
            The specific basis for the request — copyright (§16 / §23 UrhG),
            press-publisher right (§§87f–87h UrhG / DSM Art. 15), personality
            right, factual inaccuracy, or other.
          </li>
          <li>
            Where applicable, identification of the work claimed to be
            infringed: title, original URL, and date of first publication.
          </li>
          <li>A statement, signed or by verifiable e-mail, that the
              information given is accurate to the best of your knowledge.</li>
          <li>Your name and contact details for our reply.</li>
        </ul>
      </Section>

      {/* What we do */}
      <Section title="What we do, and how quickly">
        <Dl>
          <Row label="Acknowledge">
            Within {ACK_SLA_HOURS} hours of receipt at{" "}
            <span className="code-inline">legal@cloudyrion.com</span>, by
            return e-mail, we confirm receipt and assign a reference number.
          </Row>
          <Row label="Provisional measures">
            For prima-facie credible copyright or press-right notices, we may
            suppress or unlist the contested item from the live site while we
            evaluate, before the full review concludes.
          </Row>
          <Row label="Evaluate">
            We re-read the page in question against your notice and our
            editorial record (including the source-text hash, prompt version,
            and similarity metrics retained at publication time).
          </Row>
          <Row label="Decide">
            Within ten working days of acknowledgement we either (a) remove
            the item, (b) edit it, (c) replace it with a headline-and-link
            stub, or (d) decline the request with reasons.
          </Row>
          <Row label="Communicate">
            We reply in writing with the decision and the version history of
            the item. We do not delete content silently.
          </Row>
        </Dl>
      </Section>

      {/* Counter-notice */}
      <Section title="Counter-notices and disputes">
        <p className="body-serif text-[var(--color-text)]">
          If we have removed or edited content following a notice and you
          believe the removal was incorrect — for example, because you are
          the original author and the notice was filed by a third party in
          error — write to{" "}
          <a
            href="mailto:legal@cloudyrion.com"
            className="text-[var(--color-ink-red)] hover:underline underline-offset-4"
          >
            legal@cloudyrion.com
          </a>{" "}
          with the reference number and your account of the matter. We
          retain final editorial discretion, but a counter-notice will be
          read by the same person who made the removal decision.
        </p>
      </Section>

      {/* Repeat infringer policy */}
      <Section title="Sources we repeatedly cannot reuse">
        <p className="body-serif text-[var(--color-text)]">
          Where a publisher has formally objected to our use of their
          material, we add the source to a permanent exclusion list. Items
          from that source are not crawled, summarised, or republished going
          forward. The list is reviewed annually.
        </p>
      </Section>

      {/* Bad faith */}
      <Section title="Notices made in bad faith">
        <p className="body-serif text-[var(--color-text)]">
          Knowingly false notices — for example, claiming rights you do not
          hold in order to suppress lawful coverage — may expose the sender
          to liability under §§ 823, 826 BGB and § 4 UWG. We retain a record
          of every notice received, including IP and message headers.
        </p>
      </Section>

      {/* Public methodology */}
      <Section title="See also">
        <p className="body-serif text-[var(--color-text)]">
          For an account of how stories are sourced, summarised, and
          checked, see our{" "}
          <Link
            href="/reader/methodology"
            className="text-[var(--color-ink-red)] hover:underline underline-offset-4"
          >
            Methodology
          </Link>{" "}
          page. For the publisher behind this site, see the{" "}
          <Link
            href="/reader/legal-notice"
            className="text-[var(--color-ink-red)] hover:underline underline-offset-4"
          >
            Legal Notice
          </Link>
          .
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
