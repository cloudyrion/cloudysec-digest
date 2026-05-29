import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Methodology — The CloudySec Digest",
  description:
    "How The CloudySec Digest selects, summarises, and checks stories. Source classes, AI editorial use, link-not-republish policy, TDM opt-out respect, and corrections.",
};

const LAST_UPDATED = "28 April 2026";

export default function MethodologyPage() {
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
          Methodology
        </h1>
        <p
          className="body-serif italic text-[var(--color-muted)]"
          style={{ fontStyle: "italic", fontSize: "1.05rem" }}
        >
          How stories are selected, summarised, and checked.
        </p>
        <p className="smallcaps-tight text-[10px] text-[var(--color-muted)] mt-3 tnum">
          Last updated {LAST_UPDATED}
        </p>
      </header>

      {/* In short */}
      <Section title="In short">
        <p className="body-serif text-[var(--color-text)] dropcap">
          The CloudySec Digest is a weekly editorial brief produced by an
          AI-assisted pipeline at CLOUDYRION GmbH. We do not republish
          articles. We crawl public security feeds, write our own short
          summaries, and link to the original publisher. Every summary on
          this site has been generated under the rules described below;
          every story has a single, verifiable source link.
        </p>
      </Section>

      {/* Sources */}
      <Section title="Sources">
        <p className="body-serif text-[var(--color-text)]">
          Each issue draws on roughly seventy public feeds: official agencies
          (BSI, ENISA, CISA, NCSC, ANSSI), vendor security research
          (Mandiant, Microsoft, Project Zero, Unit 42, and others), and
          specialist trade press. We do not crawl behind paywalls, do not
          re-syndicate from other aggregators, and do not summarise content
          obtained via subscription-only feeds.
        </p>
        <p className="body-serif text-[var(--color-text)] mt-4">
          Sources are classified internally by type. The classification
          governs how a story is treated:
        </p>
        <Dl>
          <Row label="Class A — Official / public-domain">
            Government and supra-national advisories (BSI, CISA, ENISA, EU
            Commission). Free quoting permitted. Aimed at the bulk of the
            issue mix.
          </Row>
          <Row label="Class B — Open-licensed">
            Material under Creative Commons or equivalent, used in
            accordance with the licence terms.
          </Row>
          <Row label="Class C — Vendor security research">
            Vendor blogs and threat-intelligence write-ups. Summarised
            analytically, with the original linked as the canonical source.
          </Row>
          <Row label="Class D — Tier-1 press">
            Major news publishers covered by ancillary press-publisher
            rights (§§ 87f–87h UrhG, DSM Art. 15). By default we publish
            headline plus link only and do not generate a summary. Where a
            summary is essential to the brief, it is approved manually by
            the responsible editor.
          </Row>
          <Row label="Class E — Aggregators / forums">
            Not summarised. Treated as discussion signal only.
          </Row>
        </Dl>
      </Section>

      {/* Editorial AI */}
      <Section title="Editorial AI">
        <p className="body-serif text-[var(--color-text)]">
          Summaries are produced by Anthropic Claude (Sonnet) running under
          a fixed editorial prompt maintained by CLOUDYRION. The prompt
          instructs the model to write an analytical brief in its own words,
          not a paraphrase of the source, and to add value beyond the
          headline (context, risk framing, comparison, implications for
          European enterprise).
        </p>
        <p className="body-serif text-[var(--color-text)] mt-4">
          The model is constrained to take at most a short consecutive
          excerpt (seven words) verbatim from any single source, and only
          for unavoidable terms — proper nouns, product names, CVE
          identifiers, attributed quotations. Everything else is the
          publication&rsquo;s own formulation.
        </p>
        <p className="body-serif italic text-sm text-[var(--color-muted)] mt-4" style={{ fontStyle: "italic" }}>
          Selection and summarisation are produced by AI under editorial
          oversight at the desk that publishes the issue. The AI involvement
          is disclosed on every article page.
        </p>
      </Section>

      {/* Linking, not republishing */}
      <Section title="Linking, not republishing">
        <p className="body-serif text-[var(--color-text)]">
          Every article on this site links out to the original publisher and
          opens the source in a new tab. We do not host article bodies, do
          not bypass paywalls, and do not pre-fetch external pages on the
          reader&rsquo;s behalf. A summary on this site is intended as
          decision support — to help a CISO triage the week — not as a
          substitute for reading the original.
        </p>
      </Section>

      {/* Crawl conduct */}
      <Section title="Crawl conduct">
        <p className="body-serif text-[var(--color-text)]">
          Our crawler identifies itself as{" "}
          <span className="code-inline">CLOUDYRION-Ezine</span> in its
          User-Agent string. It respects machine-readable opt-out signals
          for text-and-data-mining (Art. 4 DSM Directive, § 44b UrhG):
        </p>
        <ul className="body-serif text-[var(--color-text)] space-y-2 list-disc pl-5 marker:text-[var(--color-ink-red)] mt-3">
          <li>
            <span className="code-inline">robots.txt</span> — both site-wide
            rules (<span className="code-inline">User-agent: *</span>) and
            rules naming our crawler specifically
            (<span className="code-inline">User-agent: CLOUDYRION-Ezine</span>).
            Granular blocks of other AI crawlers
            (e.g. <span className="code-inline">GPTBot</span>,{" "}
            <span className="code-inline">Applebot-Extended</span>) are
            read as the publisher&rsquo;s specific concern with those
            actors and do not stand in for an opt-out of our distinct
            editorial use. Publishers who want our crawler excluded can
            block <span className="code-inline">*</span> or name us
            directly; either is binding.
          </li>
          <li>
            <span className="code-inline">/ai.txt</span> and{" "}
            <span className="code-inline">/llms.txt</span> files where
            published.
          </li>
          <li>
            HTTP <span className="code-inline">X-Robots-Tag</span> response
            headers (<span className="code-inline">noai</span>,{" "}
            <span className="code-inline">noimageai</span>) and the W3C{" "}
            <span className="code-inline">tdm-reservation: 1</span>{" "}
            header on feed URLs.
          </li>
        </ul>
        <p className="body-serif text-[var(--color-text)] mt-4">
          Per-host checks are cached for seven days. A source that opts
          out is removed from the crawl set on the next pipeline run; we
          continue to be free to link to it as a hyperlink reference, but
          no content from that site is ingested or summarised.
        </p>
        <p className="body-serif italic text-sm text-[var(--color-muted)] mt-3" style={{ fontStyle: "italic" }}>
          We are lenient on fetch failure: if{" "}
          <span className="code-inline">robots.txt</span> cannot be
          reached at all (network error, malformed response), we proceed
          rather than treating the absence of a signal as an opt-out.
          Explicit opt-out signals always win, regardless of fetch state.
        </p>
      </Section>

      {/* Records */}
      <Section title="What we keep on file">
        <p className="body-serif text-[var(--color-text)]">
          For every published item we retain — internally, never published —
          the source URL, the time of crawl, the model and prompt version
          used, and a hash of the source text at the time of summarisation.
          We do not store full source texts. These records exist to allow us
          to reconstruct the editorial process for any single item if a
          rightsholder, source, or named subject asks.
        </p>
      </Section>

      {/* Mistakes */}
      <Section title="Mistakes and corrections">
        <p className="body-serif text-[var(--color-text)]">
          AI-assisted writing makes mistakes. If a summary on this site is
          inaccurate, misattributed, or misleading, we want to know. Write
          to{" "}
          <a
            href="mailto:editor@cloudyrion.com"
            className="text-[var(--color-ink-red)] hover:underline underline-offset-4"
          >
            editor@cloudyrion.com
          </a>{" "}
          and we will correct or remove the item. For copyright or
          press-publisher claims, see the{" "}
          <Link
            href="/reader/takedown"
            className="text-[var(--color-ink-red)] hover:underline underline-offset-4"
          >
            Takedown
          </Link>{" "}
          page; for what we collect from your browser when you read this
          site, see{" "}
          <Link
            href="/reader/privacy-policy"
            className="text-[var(--color-ink-red)] hover:underline underline-offset-4"
          >
            Privacy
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
  return <dl className="space-y-4 mt-4">{children}</dl>;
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
