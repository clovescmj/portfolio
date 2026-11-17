import type { ContextContent } from "@/content/projects";
import { Stat } from "./Stat";

/**
 * "Context" section of a case study.
 *
 * Below `lg` it is a single column in reading order. From `lg` it is the
 * designed 6-column grid: titles in columns 1–2, copy in 3–4, figures and
 * findings in 5–6, with a 1px spacer row between the two bands.
 */
export function ContextSection({ context }: { context: ContextContent }) {
  const { usageData, stats, userResearch, findings } = context;

  return (
    <section
      aria-labelledby="context-title"
      className="px-gutter max-w-page mx-auto grid w-full grid-cols-1 gap-x-8 gap-y-6 lg:grid-cols-6 lg:grid-rows-[auto_auto_1px_auto]"
    >
      <h2
        id="context-title"
        className="text-section text-ink lg:col-span-2 lg:row-start-1"
      >
        {context.title}
      </h2>

      <h3 className="text-subsection text-ink lg:col-span-2 lg:row-start-2">
        {context.subtitle}
      </h3>

      <div className="flex flex-col gap-2 lg:col-[3/span_2] lg:row-start-2">
        <h4 className="text-block text-ink">{usageData.title}</h4>
        <div className="text-copy text-ink flex flex-col gap-2">
          {usageData.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>

      <dl className="bg-surface-panel grid grid-cols-2 content-start gap-x-8 gap-y-4 p-4 lg:col-[5/span_2] lg:row-start-2">
        {stats.map((stat) => (
          <Stat key={stat.label} {...stat} />
        ))}
      </dl>

      <div aria-hidden className="hidden lg:col-span-6 lg:row-start-3 lg:block" />

      <div className="flex flex-col gap-2 lg:col-[3/span_2] lg:row-start-4">
        <h4 className="text-block text-ink">{userResearch.title}</h4>
        <p className="text-copy text-ink">{userResearch.body}</p>
      </div>

      <div className="flex flex-col gap-6 lg:col-[5/span_2] lg:row-start-4">
        {findings.map((finding) => (
          <div key={finding.title} className="flex flex-col gap-2">
            <h4 className="text-label text-ink">{finding.title}</h4>
            <p className="text-copy text-ink">{finding.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
