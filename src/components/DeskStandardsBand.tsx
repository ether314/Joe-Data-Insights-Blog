import Link from "@/components/Link";

const START_HERE = [
  { href: "/about", label: "Who publishes this" },
  { href: "/methodology", label: "How numbers are handled" },
  { href: "/blog", label: "Read a full essay" },
] as const;

const PILLARS = [
  {
    title: "Original charts",
    body: "Figures are built for the story they sit in, never another outlet’s graphic.",
  },
  {
    title: "Named public sources",
    body: "Statistical agencies, regulators and official ledgers, cited so you can check them.",
  },
  {
    title: "Analysis, not a dump",
    body: "We state what is being counted, for whom, and in which vintage.",
  },
] as const;

const WE_PUBLISH = [
  "Standalone visual essays: one question, one original figure set, one sourced argument.",
  "Interactive charts built for the story from public statistical products.",
  "Named agencies, vintages, and definitions next to the claim — not a naked KPI.",
  "Corrections when a number or framing is wrong, documented on the story.",
] as const;

const WE_DO_NOT = [
  "Scraped ranking galleries or screenshot farms from other outlets.",
  "Sequel chains that restate the same chart with a new quarter stamp.",
  "Placeholder copy, invented comments, or fake social proof.",
  "Doorway pages whose only job is to host ads around thin text.",
] as const;

const SCOPE = [
  { heading: "We publish", items: WE_PUBLISH },
  { heading: "We do not publish", items: WE_DO_NOT },
] as const;

/** Who publishes this, where to start, and what the desk will and will not run. */
export function DeskStandardsBand() {
  return (
    <section id="desk-standards" className="border-y border-slate-200 bg-white py-10">
      <div className="site-container">
        <div className="grid gap-8 lg:grid-cols-[2fr_3fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-cyan-700">
              Why this desk exists
            </p>
            <h2 className="mt-2 font-serif text-2xl font-bold text-slate-900">
              Visual essays with a paper trail
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Theta Scribe publishes standalone analyses: an original chart and the argument that
              makes it usable.
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {START_HERE.map((step) => (
                <li key={step.href}>
                  <Link
                    href={step.href}
                    className="inline-flex rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-cyan-800 transition hover:border-cyan-300 hover:bg-cyan-50"
                  >
                    {step.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <dl className="grid content-start gap-5 sm:grid-cols-3">
            {PILLARS.map((pillar) => (
              <div key={pillar.title} className="border-l-2 border-cyan-300 pl-4">
                <dt className="text-sm font-bold text-slate-900">{pillar.title}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-slate-600">{pillar.body}</dd>
              </div>
            ))}
          </dl>
        </div>

        <details className="mt-8 border-t border-slate-200 pt-4">
          <summary className="cursor-pointer text-sm font-semibold text-slate-900">
            What we publish, and what we refuse
          </summary>
          <div className="mt-4 grid gap-6 md:grid-cols-2">
            {SCOPE.map((column) => (
              <div key={column.heading}>
                <h3 className="text-sm font-bold text-slate-900">{column.heading}</h3>
                <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-600">
                  {column.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm text-slate-600">
            Full policy:{" "}
            <Link href="/methodology" className="font-semibold text-cyan-800 underline underline-offset-2">
              editorial standards
            </Link>
            .
          </p>
        </details>
      </div>
    </section>
  );
}
