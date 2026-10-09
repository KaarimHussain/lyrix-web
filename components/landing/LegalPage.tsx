import type { ReactNode } from "react";
import { PageHero, PageShell } from "./PageShell";

type Section = { title: string; body: ReactNode };

export function LegalPage({ title, accent, intro, updated, sections, children }: {
  title: string;
  accent: string;
  intro: string;
  updated?: string;
  sections?: Section[];
  children?: ReactNode;
}) {
  return (
    <PageShell cta={false}>
      <PageHero eyebrow={updated ? `Legal  ·  Updated ${updated}` : "Legal"} title={title} accent={accent} text={intro} />
      <section className="px-4 pb-28 font-geist">
        <div className="mx-auto grid max-w-[1000px] gap-10 md:grid-cols-[200px_1fr]">
          {sections && (
            <nav aria-label="On this page" className="reveal max-md:hidden">
              <ol className="sticky top-32 space-y-3 text-sm text-stone">
                {sections.map((s, i) => (
                  <li key={s.title}>
                    <a href={`#s${i + 1}`} className="flex gap-3 transition-colors hover:text-ink">
                      <span className="font-mono text-xs text-leaf">{String(i + 1).padStart(2, "0")}</span>
                      {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <div className={`reveal rounded-[26px] border border-line bg-cream p-10 max-sm:p-6 ${sections ? "" : "md:col-span-2"}`}>
            {sections ? (
              <ol className="divide-y divide-line">
                {sections.map((s, i) => (
                  <li key={s.title} id={`s${i + 1}`} className="scroll-mt-32 py-7 first:pt-0 last:pb-0">
                    <h2 className="flex items-baseline gap-4 text-[22px] font-semibold leading-[1.2] tracking-[-0.02em] text-ink">
                      <span className="font-mono text-sm font-medium text-leaf">{String(i + 1).padStart(2, "0")}</span>
                      {s.title}
                    </h2>
                    <div className="mt-3 pl-9 text-base leading-[1.7] text-stone max-sm:pl-0">{s.body}</div>
                  </li>
                ))}
              </ol>
            ) : (
              children
            )}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
